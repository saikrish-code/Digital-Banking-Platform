package com.apex.bank.notification.controller;

import com.apex.bank.notification.config.WebSocketConfig;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    @PostMapping("/test")
    public ResponseEntity<Map<String, String>> triggerTestNotification(@RequestParam String message) {
        WebSocketConfig.broadcast("{\"event\":\"TEST\",\"message\":\"" + message + "\"}");
        return ResponseEntity.ok(Map.of("message", "Test alert broadcasted"));
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, String>> getStatus() {
        return ResponseEntity.ok(Map.of("status", "ACTIVE", "websocket", "/ws/notifications"));
    }
}
