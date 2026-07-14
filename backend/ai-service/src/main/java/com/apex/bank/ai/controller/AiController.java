package com.apex.bank.ai.controller;

import com.apex.bank.ai.entity.Budget;
import com.apex.bank.ai.entity.SavingsGoal;
import com.apex.bank.ai.service.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/ai")
public class AiController {

    @Autowired
    private AiService aiService;

    @GetMapping("/budgets")
    public ResponseEntity<List<Budget>> getBudgets(@RequestHeader("X-User-Id") String userId) {
        return ResponseEntity.ok(aiService.getBudgets(UUID.fromString(userId)));
    }

    @PostMapping("/budgets")
    public ResponseEntity<Budget> createBudget(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody Budget budget) {
        return ResponseEntity.ok(aiService.createBudget(UUID.fromString(userId), budget));
    }

    @GetMapping("/goals")
    public ResponseEntity<List<SavingsGoal>> getGoals(@RequestHeader("X-User-Id") String userId) {
        return ResponseEntity.ok(aiService.getGoals(UUID.fromString(userId)));
    }

    @PostMapping("/goals")
    public ResponseEntity<SavingsGoal> createGoal(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody SavingsGoal goal) {
        return ResponseEntity.ok(aiService.createGoal(UUID.fromString(userId), goal));
    }

    @GetMapping("/health-score")
    public ResponseEntity<Map<String, Object>> getScore(@RequestHeader("X-User-Id") String userId) {
        int score = aiService.getFinancialHealthScore(UUID.fromString(userId));
        return ResponseEntity.ok(Map.of(
            "score", score,
            "status", score >= 85 ? "EXCELLENT" : (score >= 70 ? "GOOD" : "WARNING")
        ));
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody Map<String, String> payload) {
        String msg = payload.get("message");
        String reply = aiService.generateAdvisorResponse(UUID.fromString(userId), msg);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
