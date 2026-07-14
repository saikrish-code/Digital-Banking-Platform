package com.apex.bank.transaction.service;

import com.apex.bank.transaction.entity.Transaction;
import com.apex.bank.transaction.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Duration;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@Service
@Transactional
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired(required = false)
    private StringRedisTemplate redisTemplate;

    @Autowired(required = false)
    private KafkaTemplate<String, Object> kafkaTemplate;

    private final Random random = new Random();

    public List<Transaction> getHistory(UUID walletId, UUID accountId) {
        return transactionRepository.findHistory(walletId, accountId);
    }

    public Transaction executeTransaction(Transaction txn) {
        // Idempotency Check using Redis
        if (txn.getIdempotencyKey() != null && !txn.getIdempotencyKey().isEmpty()) {
            if (redisTemplate != null) {
                Boolean isNew = redisTemplate.opsForValue().setIfAbsent(
                        "idempotency:" + txn.getIdempotencyKey(),
                        "PROCESSING",
                        Duration.ofMinutes(10)
                );
                if (Boolean.FALSE.equals(isNew)) {
                    return transactionRepository.findByIdempotencyKey(txn.getIdempotencyKey())
                            .orElseThrow(() -> new RuntimeException("Transaction is already processing"));
                }
            } else {
                // Fallback to DB check
                if (transactionRepository.findByIdempotencyKey(txn.getIdempotencyKey()).isPresent()) {
                    return transactionRepository.findByIdempotencyKey(txn.getIdempotencyKey()).get();
                }
            }
        }

        txn.setReference(generateReference());
        txn.setStatus("COMPLETED");

        Transaction savedTxn = transactionRepository.save(txn);

        if (redisTemplate != null && txn.getIdempotencyKey() != null) {
            redisTemplate.opsForValue().set("idempotency:" + txn.getIdempotencyKey(), "COMPLETED", Duration.ofDays(1));
        }

        // Publish to Kafka topic for async notifications & analytics
        try {
            if (kafkaTemplate != null) {
                kafkaTemplate.send("transaction-events", savedTxn);
            }
        } catch (Exception e) {
            System.err.println("Kafka unavailable, transaction event not published: " + e.getMessage());
        }

        return savedTxn;
    }

    private String generateReference() {
        StringBuilder sb = new StringBuilder("TXN");
        for (int i = 0; i < 12; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }
}
