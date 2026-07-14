package com.apex.bank.wallet.service;

import com.apex.bank.wallet.entity.Wallet;
import com.apex.bank.wallet.repository.WalletRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
public class WalletService {

    @Autowired
    private WalletRepository walletRepository;

    public List<Wallet> getWalletsForUser(UUID userId) {
        List<Wallet> wallets = walletRepository.findByUserId(userId);
        if (wallets.isEmpty()) {
            // Auto-create default wallets for a premium experience
            Wallet usdWallet = Wallet.builder()
                    .userId(userId)
                    .currency("USD")
                    .balance(new BigDecimal("5000.0000")) // Generous starting balance
                    .status("ACTIVE")
                    .dailyLimit(new BigDecimal("10000.00"))
                    .build();
            
            Wallet eurWallet = Wallet.builder()
                    .userId(userId)
                    .currency("EUR")
                    .balance(new BigDecimal("1500.0000"))
                    .status("ACTIVE")
                    .dailyLimit(new BigDecimal("10000.00"))
                    .build();

            Wallet gbpWallet = Wallet.builder()
                    .userId(userId)
                    .currency("GBP")
                    .balance(new BigDecimal("1000.0000"))
                    .status("ACTIVE")
                    .dailyLimit(new BigDecimal("10000.00"))
                    .build();

            wallets = List.of(walletRepository.save(usdWallet), walletRepository.save(eurWallet), walletRepository.save(gbpWallet));
        }
        return wallets;
    }

    public Wallet createWallet(UUID userId, String currency) {
        String cleanCurrency = currency.toUpperCase();
        Optional<Wallet> existing = walletRepository.findByUserIdAndCurrency(userId, cleanCurrency);
        if (existing.isPresent()) {
            return existing.get();
        }

        Wallet wallet = Wallet.builder()
                .userId(userId)
                .currency(cleanCurrency)
                .balance(BigDecimal.ZERO)
                .status("ACTIVE")
                .dailyLimit(new BigDecimal("10000.00"))
                .build();

        return walletRepository.save(wallet);
    }

    public Wallet convertCurrency(UUID userId, String fromCurrency, String toCurrency, BigDecimal amount) {
        Wallet fromWallet = walletRepository.findByUserIdAndCurrency(userId, fromCurrency.toUpperCase())
                .orElseThrow(() -> new RuntimeException("Sender wallet not found"));
        Wallet toWallet = walletRepository.findByUserIdAndCurrency(userId, toCurrency.toUpperCase())
                .orElseThrow(() -> new RuntimeException("Target wallet not found"));

        if (fromWallet.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        BigDecimal rate = getMockRate(fromCurrency, toCurrency);
        BigDecimal convertedAmount = amount.multiply(rate).setScale(4, RoundingMode.HALF_UP);

        fromWallet.setBalance(fromWallet.getBalance().subtract(amount));
        toWallet.setBalance(toWallet.getBalance().add(convertedAmount));

        walletRepository.save(fromWallet);
        return walletRepository.save(toWallet);
    }

    public Wallet updateBalance(UUID userId, String currency, BigDecimal amount, boolean isCredit) {
        Wallet wallet = walletRepository.findByUserIdAndCurrency(userId, currency.toUpperCase())
                .orElseThrow(() -> new RuntimeException("Wallet not found"));

        if ("FROZEN".equals(wallet.getStatus())) {
            throw new RuntimeException("Wallet is frozen");
        }

        if (isCredit) {
            wallet.setBalance(wallet.getBalance().add(amount));
        } else {
            if (wallet.getBalance().compareTo(amount) < 0) {
                throw new RuntimeException("Insufficient funds in wallet");
            }
            wallet.setBalance(wallet.getBalance().subtract(amount));
        }
        return walletRepository.save(wallet);
    }

    public Wallet toggleFreezeWallet(UUID walletId) {
        Wallet wallet = walletRepository.findById(walletId)
                .orElseThrow(() -> new RuntimeException("Wallet not found"));
        
        wallet.setStatus("ACTIVE".equals(wallet.getStatus()) ? "FROZEN" : "ACTIVE");
        return walletRepository.save(wallet);
    }

    public BigDecimal getMockRate(String from, String to) {
        String key = from.toUpperCase() + "_" + to.toUpperCase();
        switch (key) {
            case "USD_EUR": return new BigDecimal("0.92");
            case "EUR_USD": return new BigDecimal("1.09");
            case "USD_GBP": return new BigDecimal("0.79");
            case "GBP_USD": return new BigDecimal("1.27");
            case "EUR_GBP": return new BigDecimal("0.86");
            case "GBP_EUR": return new BigDecimal("1.16");
            case "USD_INR": return new BigDecimal("83.50");
            case "INR_USD": return new BigDecimal("0.012");
            default: return BigDecimal.ONE;
        }
    }
}
