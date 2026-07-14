package com.apex.bank.account.service;

import com.apex.bank.account.entity.BankAccount;
import com.apex.bank.account.entity.Card;
import com.apex.bank.account.repository.BankAccountRepository;
import com.apex.bank.account.repository.CardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.UUID;

@Service
@Transactional
public class AccountService {

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Autowired
    private CardRepository cardRepository;

    private final Random random = new Random();

    public List<BankAccount> getAccountsForUser(UUID userId) {
        List<BankAccount> accounts = bankAccountRepository.findByUserId(userId);
        if (accounts.isEmpty()) {
            // Auto-create standard Savings and Current checking accounts
            BankAccount savings = BankAccount.builder()
                    .userId(userId)
                    .accountNumber(generateAccountNumber())
                    .iban(generateIban())
                    .swift("APEXGB2LXXX")
                    .accountType("SAVINGS")
                    .balance(new BigDecimal("12500.00")) // Generous starting balance
                    .currency("USD")
                    .status("ACTIVE")
                    .build();

            BankAccount checking = BankAccount.builder()
                    .userId(userId)
                    .accountNumber(generateAccountNumber())
                    .iban(generateIban())
                    .swift("APEXGB2LXXX")
                    .accountType("CURRENT")
                    .balance(new BigDecimal("3500.00"))
                    .currency("USD")
                    .status("ACTIVE")
                    .build();

            accounts = List.of(bankAccountRepository.save(savings), bankAccountRepository.save(checking));
        }
        return accounts;
    }

    public BankAccount createAccount(UUID userId, String type, String currency) {
        BankAccount account = BankAccount.builder()
                .userId(userId)
                .accountNumber(generateAccountNumber())
                .iban(generateIban())
                .swift("APEXGB2LXXX")
                .accountType(type.toUpperCase())
                .balance(BigDecimal.ZERO)
                .currency(currency.toUpperCase())
                .status("ACTIVE")
                .build();

        return bankAccountRepository.save(account);
    }

    public List<Card> getCardsForAccount(UUID accountId) {
        List<Card> cards = cardRepository.findByAccountId(accountId);
        if (cards.isEmpty()) {
            // Auto-create a mock Virtual Card for immediate use
            Card card = Card.builder()
                    .accountId(accountId)
                    .cardNumber(generateCardNumber())
                    .cvv(String.format("%03d", random.nextInt(1000)))
                    .expiryDate(generateExpiryDate())
                    .cardType("VIRTUAL")
                    .cardHolderName("APEX CUSTOMER")
                    .status("ACTIVE")
                    .dailyLimit(new BigDecimal("2500.00"))
                    .pinHash("1234") // simple mock hashed pin
                    .build();
            cards = List.of(cardRepository.save(card));
        }
        return cards;
    }

    public Card issueCard(UUID accountId, String type, String holderName) {
        Card card = Card.builder()
                .accountId(accountId)
                .cardNumber(generateCardNumber())
                .cvv(String.format("%03d", random.nextInt(1000)))
                .expiryDate(generateExpiryDate())
                .cardType(type.toUpperCase())
                .cardHolderName(holderName)
                .status("ACTIVE")
                .dailyLimit(new BigDecimal("2000.00"))
                .pinHash("1234")
                .build();

        return cardRepository.save(card);
    }

    public Card toggleFreezeCard(UUID cardId) {
        Card card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("Card not found"));
        card.setStatus("ACTIVE".equals(card.getStatus()) ? "FROZEN" : "ACTIVE");
        return cardRepository.save(card);
    }

    public Card updateCardLimit(UUID cardId, BigDecimal limit) {
        Card card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("Card not found"));
        card.setDailyLimit(limit);
        return cardRepository.save(card);
    }

    public void updateCardPin(UUID cardId, String newPin) {
        Card card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("Card not found"));
        card.setPinHash(newPin); // In production this would be hashed via BCrypt
        cardRepository.save(card);
    }

    private String generateAccountNumber() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 10; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }

    private String generateIban() {
        StringBuilder sb = new StringBuilder("GB29APEX");
        for (int i = 0; i < 14; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }

    private String generateCardNumber() {
        StringBuilder sb = new StringBuilder("4532"); // Visa default prefix
        for (int i = 0; i < 12; i++) {
            if (i > 0 && i % 4 == 0) {
                // Formatting is handled client-side or kept raw
            }
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }

    private String generateExpiryDate() {
        LocalDate futureDate = LocalDate.now().plusYears(4);
        return String.format("%02d/%02d", futureDate.getMonthValue(), futureDate.getYear() % 100);
    }
}
