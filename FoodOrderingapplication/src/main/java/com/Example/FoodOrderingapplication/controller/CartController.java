package com.Example.FoodOrderingapplication.controller;

import com.Example.FoodOrderingapplication.dto.CartDto;
import com.Example.FoodOrderingapplication.security.UserPrincipal;
import com.Example.FoodOrderingapplication.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping
    public ResponseEntity<CartDto> getCart(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        CartDto cart = cartService.getCart(userPrincipal.getId());
        return ResponseEntity.ok(cart);
    }

    @PostMapping("/add")
    public ResponseEntity<CartDto> addToCart(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam("foodItemId") Long foodItemId,
            @RequestParam("quantity") Integer quantity) {
        CartDto cart = cartService.addToCart(userPrincipal.getId(), foodItemId, quantity);
        return ResponseEntity.ok(cart);
    }

    @PutMapping("/update")
    public ResponseEntity<CartDto> updateCartItem(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam("cartItemId") Long cartItemId,
            @RequestParam("quantity") Integer quantity) {
        CartDto cart = cartService.updateCartItem(userPrincipal.getId(), cartItemId, quantity);
        return ResponseEntity.ok(cart);
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<CartDto> removeCartItem(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @PathVariable("id") Long cartItemId) {
        CartDto cart = cartService.removeCartItem(userPrincipal.getId(), cartItemId);
        return ResponseEntity.ok(cart);
    }

    @DeleteMapping("/clear")
    public ResponseEntity<CartDto> clearCart(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        CartDto cart = cartService.clearCart(userPrincipal.getId());
        return ResponseEntity.ok(cart);
    }
}
