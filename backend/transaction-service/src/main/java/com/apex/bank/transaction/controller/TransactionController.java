package com.apex.bank.transaction.controller;

import com.apex.bank.transaction.entity.Transaction;
import com.apex.bank.transaction.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @GetMapping
    public ResponseEntity<List<Transaction>> getHistory(
            @RequestParam(required = false) UUID walletId,
            @RequestParam(required = false) UUID accountId) {
        return ResponseEntity.ok(transactionService.getHistory(walletId, accountId));
    }

    @PostMapping
    public ResponseEntity<Transaction> createTransaction(@RequestBody Transaction txn) {
        return ResponseEntity.ok(transactionService.executeTransaction(txn));
    }
}
