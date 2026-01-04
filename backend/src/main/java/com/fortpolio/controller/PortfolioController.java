package com.fortpolio.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class PortfolioController {

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "Portfolio API is running");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/info")
    public ResponseEntity<Map<String, Object>> getInfo() {
        Map<String, Object> info = new HashMap<>();
        info.put("name", "Portfolio API");
        info.put("version", "1.0.0");
        info.put("description", "Backend API for Portfolio Website");
        return ResponseEntity.ok(info);
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> contact(@RequestBody Map<String, String> contactData) {
        Map<String, String> response = new HashMap<>();
        // In a real application, you would save this to a database
        // and send an email notification
        response.put("status", "success");
        response.put("message", "Thank you for your message. I'll get back to you soon!");
        return ResponseEntity.ok(response);
    }
}

