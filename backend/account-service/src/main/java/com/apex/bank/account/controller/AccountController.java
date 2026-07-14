package com.apex.bank.account.controller;

import com.apex.bank.account.entity.BankAccount;
import com.apex.bank.account.entity.Card;
import com.apex.bank.account.service.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/accounts")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @GetMapping
    public ResponseEntity<List<BankAccount>> getAccounts(@RequestHeader("X-User-Id") String userId) {
        return ResponseEntity.ok(accountService.getAccountsForUser(UUID.fromString(userId)));
    }

    @PostMapping
    public ResponseEntity<BankAccount> createAccount(
            @RequestHeader("X-User-Id") String userId,
            @RequestParam String type,
            @RequestParam String currency) {
        return ResponseEntity.ok(accountService.createAccount(UUID.fromString(userId), type, currency));
    }

    @GetMapping("/{accountId}/cards")
    public ResponseEntity<List<Card>> getCards(@PathVariable UUID accountId) {
        return ResponseEntity.ok(accountService.getCardsForAccount(accountId));
    }

    @PostMapping("/{accountId}/cards")
    public ResponseEntity<Card> issueCard(
            @PathVariable UUID accountId,
            @RequestBody Map<String, String> payload) {
        String type = payload.get("type");
        String holderName = payload.get("holderName");
        return ResponseEntity.ok(accountService.issueCard(accountId, type, holderName));
    }

    @PostMapping("/cards/{cardId}/freeze")
    public ResponseEntity<Card> toggleFreeze(@PathVariable UUID cardId) {
        return ResponseEntity.ok(accountService.toggleFreezeCard(cardId));
    }

    @PutMapping("/cards/{cardId}/limit")
    public ResponseEntity<Card> updateLimit(
            @PathVariable UUID cardId,
            @RequestBody Map<String, BigDecimal> payload) {
        BigDecimal limit = payload.get("limit");
        return ResponseEntity.ok(accountService.updateCardLimit(cardId, limit));
    }

    @PutMapping("/cards/{cardId}/pin")
    public ResponseEntity<Map<String, String>> updatePin(
            @PathVariable UUID cardId,
            @RequestBody Map<String, String> payload) {
        String pin = payload.get("pin");
        accountService.updateCardPin(cardId, pin);
        return ResponseEntity.ok(Map.of("message", "PIN updated successfully"));
    }
}
