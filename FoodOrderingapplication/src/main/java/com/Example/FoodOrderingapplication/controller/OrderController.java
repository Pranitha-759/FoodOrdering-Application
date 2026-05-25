package com.Example.FoodOrderingapplication.controller;

import com.Example.FoodOrderingapplication.dto.OrderDto;
import com.Example.FoodOrderingapplication.dto.OrderRequest;
import com.Example.FoodOrderingapplication.entity.OrderStatus;
import com.Example.FoodOrderingapplication.security.UserPrincipal;
import com.Example.FoodOrderingapplication.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class OrderController {

    @Autowired
    private OrderService orderService;

    // User API: Place order from cart
    @PostMapping("/api/orders")
    public ResponseEntity<OrderDto> placeOrder(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody OrderRequest request) {
        OrderDto order = orderService.placeOrder(userPrincipal.getId(), request);
        return new ResponseEntity<>(order, HttpStatus.CREATED);
    }

    // User API: Get order history
    @GetMapping("/api/orders")
    public ResponseEntity<List<OrderDto>> getOrderHistory(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<OrderDto> orders = orderService.getOrdersForUser(userPrincipal.getId());
        return ResponseEntity.ok(orders);
    }

    // User/Admin API: Get order details
    @GetMapping("/api/orders/{id}")
    public ResponseEntity<OrderDto> getOrderById(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable("id") Long orderId) {
        // Check if role is admin to bypass user validation
        boolean isAdmin = userPrincipal.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"));
        
        OrderDto order = orderService.getOrderById(orderId, userPrincipal.getId(), isAdmin);
        return ResponseEntity.ok(order);
    }

    // User API: Cancel order
    @PatchMapping("/api/orders/{id}/cancel")
    public ResponseEntity<OrderDto> cancelOrder(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable("id") Long orderId) {
        boolean isAdmin = userPrincipal.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"));

        OrderDto order = orderService.cancelOrder(orderId, userPrincipal.getId(), isAdmin);
        return ResponseEntity.ok(order);
    }

    // Admin API: Get all orders
    @GetMapping("/api/admin/orders")
    public ResponseEntity<List<OrderDto>> getAllOrders() {
        List<OrderDto> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }

    // Admin API: Update order status
    @PatchMapping("/api/admin/orders/{id}/status")
    public ResponseEntity<OrderDto> updateOrderStatus(
            @PathVariable("id") Long orderId,
            @RequestParam("status") OrderStatus status) {
        OrderDto order = orderService.updateOrderStatus(orderId, status);
        return ResponseEntity.ok(order);
    }
}
