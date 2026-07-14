package com.apex.bank.notification.consumer;

import com.apex.bank.notification.config.WebSocketConfig;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class NotificationKafkaConsumer {

    @KafkaListener(topics = "transaction-events", groupId = "notification-group")
    public void listenTransaction(Map<String, Object> transaction) {
        try {
            String type = (String) transaction.get("type");
            Double amount = (Double) transaction.get("amount");
            String currency = (String) transaction.get("currency");
            String status = (String) transaction.get("status");
            String ref = (String) transaction.get("reference");

            String message = String.format(
                "{\"event\":\"TRANSACTION\",\"type\":\"%s\",\"amount\":%.2f,\"currency\":\"%s\",\"status\":\"%s\",\"reference\":\"%s\"}",
                type, amount, currency, status, ref
            );

            WebSocketConfig.broadcast(message);
        } catch (Exception e) {
            System.err.println("Error processing Kafka transaction event: " + e.getMessage());
        }
    }
}
