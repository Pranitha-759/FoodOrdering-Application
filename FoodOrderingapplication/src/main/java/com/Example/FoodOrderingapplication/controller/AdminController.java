package com.Example.FoodOrderingapplication.controller;

import com.Example.FoodOrderingapplication.dto.DashboardAnalyticsDto;
import com.Example.FoodOrderingapplication.dto.UserDto;
import com.Example.FoodOrderingapplication.service.AuthService;
import com.Example.FoodOrderingapplication.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private AuthService authService;

    // Admin API: Fetch dashboard stats & charts data
    @GetMapping("/analytics")
    public ResponseEntity<DashboardAnalyticsDto> getDashboardAnalytics() {
        DashboardAnalyticsDto analytics = orderService.getDashboardAnalytics();
        return ResponseEntity.ok(analytics);
    }

    // Admin API: List all registered users
    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        List<UserDto> users = authService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    // Admin API: Block / unblock a user account
    @PatchMapping("/users/{id}/block")
    public ResponseEntity<UserDto> toggleUserBlock(@PathVariable("id") Long id) {
        UserDto user = authService.toggleUserBlock(id);
        return ResponseEntity.ok(user);
    }
}
