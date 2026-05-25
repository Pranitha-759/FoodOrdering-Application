package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.dto.CartDto;

public interface CartService {
    CartDto getCart(Long userId);
    CartDto addToCart(Long userId, Long foodItemId, Integer quantity);
    CartDto updateCartItem(Long userId, Long cartItemId, Integer quantity);
    CartDto removeCartItem(Long userId, Long cartItemId);
    CartDto clearCart(Long userId);
}
