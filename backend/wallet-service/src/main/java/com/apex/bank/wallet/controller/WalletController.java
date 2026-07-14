package com.apex.bank.wallet.controller;

import com.apex.bank.wallet.entity.Wallet;
import com.apex.bank.wallet.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/wallets")
public class WalletController {

    @Autowired
    private WalletService walletService;

    @GetMapping
    public ResponseEntity<List<Wallet>> getWallets(@RequestHeader("X-User-Id") String userId) {
        return ResponseEntity.ok(walletService.getWalletsForUser(UUID.fromString(userId)));
    }

    @PostMapping
    public ResponseEntity<Wallet> createWallet(
            @RequestHeader("X-User-Id") String userId,
            @RequestParam String currency) {
        return ResponseEntity.ok(walletService.createWallet(UUID.fromString(userId), currency));
    }

    @PostMapping("/convert")
    public ResponseEntity<Wallet> convertCurrency(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody Map<String, String> payload) {
        String from = payload.get("from");
        String to = payload.get("to");
        BigDecimal amount = new BigDecimal(payload.get("amount"));
        return ResponseEntity.ok(walletService.convertCurrency(UUID.fromString(userId), from, to, amount));
    }

    @PostMapping("/{id}/freeze")
    public ResponseEntity<Wallet> toggleFreeze(@PathVariable UUID id) {
        return ResponseEntity.ok(walletService.toggleFreezeWallet(id));
    }

    @GetMapping("/rates")
    public ResponseEntity<Map<String, BigDecimal>> getRates(@RequestParam String from) {
        Map<String, BigDecimal> rates = Map.of(
            "EUR", walletService.getMockRate(from, "EUR"),
            "GBP", walletService.getMockRate(from, "GBP"),
            "USD", walletService.getMockRate(from, "USD"),
            "INR", walletService.getMockRate(from, "INR")
        );
        return ResponseEntity.ok(rates);
    }
}
