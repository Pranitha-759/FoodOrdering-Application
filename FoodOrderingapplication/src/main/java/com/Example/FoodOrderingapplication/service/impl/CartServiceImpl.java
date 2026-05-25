package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.dto.CartDto;
import com.Example.FoodOrderingapplication.dto.CartItemDto;
import com.Example.FoodOrderingapplication.entity.Cart;
import com.Example.FoodOrderingapplication.entity.CartItem;
import com.Example.FoodOrderingapplication.entity.FoodItem;
import com.Example.FoodOrderingapplication.entity.User;
import com.Example.FoodOrderingapplication.exception.BadRequestException;
import com.Example.FoodOrderingapplication.exception.ResourceNotFoundException;
import com.Example.FoodOrderingapplication.repository.CartItemRepository;
import com.Example.FoodOrderingapplication.repository.CartRepository;
import com.Example.FoodOrderingapplication.repository.FoodItemRepository;
import com.Example.FoodOrderingapplication.repository.UserRepository;
import com.Example.FoodOrderingapplication.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Override
    @Transactional
    public CartDto getCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return mapToDto(cart);
    }

    @Override
    @Transactional
    public CartDto addToCart(Long userId, Long foodItemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        FoodItem foodItem = foodItemRepository.findById(foodItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found with id: " + foodItemId));

        if (!foodItem.isAvailable()) {
            throw new BadRequestException("Food item is currently not available");
        }

        // Verify that the food item belongs to an active restaurant
        if (!foodItem.getRestaurant().isActive()) {
            throw new BadRequestException("The restaurant for this food item is currently inactive");
        }

        CartItem cartItem = cartItemRepository.findByCartIdAndFoodItemId(cart.getId(), foodItemId)
                .orElse(null);

        if (cartItem != null) {
            cartItem.setQuantity(cartItem.getQuantity() + quantity);
            cartItem.setPrice(cartItem.getQuantity() * foodItem.getPrice());
        } else {
            cartItem = CartItem.builder()
                    .cart(cart)
                    .foodItem(foodItem)
                    .quantity(quantity)
                    .price(quantity * foodItem.getPrice())
                    .build();
            cart.getCartItems().add(cartItem);
        }

        cartItemRepository.save(cartItem);
        updateCartTotal(cart);
        Cart savedCart = cartRepository.save(cart);

        return mapToDto(savedCart);
    }

    @Override
    @Transactional
    public CartDto updateCartItem(Long userId, Long cartItemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found with id: " + cartItemId));

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new BadRequestException("Unauthorized access to this cart item");
        }

        if (quantity <= 0) {
            cart.getCartItems().remove(cartItem);
            cartItemRepository.delete(cartItem);
        } else {
            cartItem.setQuantity(quantity);
            cartItem.setPrice(quantity * cartItem.getFoodItem().getPrice());
            cartItemRepository.save(cartItem);
        }

        updateCartTotal(cart);
        Cart savedCart = cartRepository.save(cart);
        return mapToDto(savedCart);
    }

    @Override
    @Transactional
    public CartDto removeCartItem(Long userId, Long cartItemId) {
        Cart cart = getOrCreateCart(userId);
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found with id: " + cartItemId));

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new BadRequestException("Unauthorized access to this cart item");
        }

        cart.getCartItems().remove(cartItem);
        cartItemRepository.delete(cartItem);

        updateCartTotal(cart);
        Cart savedCart = cartRepository.save(cart);
        return mapToDto(savedCart);
    }

    @Override
    @Transactional
    public CartDto clearCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        cartItemRepository.deleteAll(cart.getCartItems());
        cart.getCartItems().clear();
        cart.setTotalAmount(0.0);
        Cart savedCart = cartRepository.save(cart);
        return mapToDto(savedCart);
    }

    private Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
                    Cart newCart = Cart.builder()
                            .user(user)
                            .totalAmount(0.0)
                            .cartItems(new ArrayList<>())
                            .build();
                    return cartRepository.save(newCart);
                });
    }

    private void updateCartTotal(Cart cart) {
        double total = cart.getCartItems().stream()
                .mapToDouble(CartItem::getPrice)
                .sum();
        cart.setTotalAmount(total);
    }

    private CartDto mapToDto(Cart cart) {
        CartDto dto = new CartDto();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());
        dto.setTotalAmount(cart.getTotalAmount());
        dto.setCartItems(cart.getCartItems().stream()
                .map(item -> {
                    CartItemDto itemDto = new CartItemDto();
                    itemDto.setId(item.getId());
                    itemDto.setFoodItemId(item.getFoodItem().getId());
                    itemDto.setFoodItemName(item.getFoodItem().getName());
                    itemDto.setFoodItemDescription(item.getFoodItem().getDescription());
                    itemDto.setFoodItemPrice(item.getFoodItem().getPrice());
                    itemDto.setFoodItemImageUrl(item.getFoodItem().getImageUrl());
                    itemDto.setQuantity(item.getQuantity());
                    itemDto.setPrice(item.getPrice());
                    return itemDto;
                })
                .collect(Collectors.toList()));
        return dto;
    }
}
