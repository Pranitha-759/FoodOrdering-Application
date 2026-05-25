package com.Example.FoodOrderingapplication.controller;

import com.Example.FoodOrderingapplication.dto.FoodItemDto;
import com.Example.FoodOrderingapplication.service.FoodItemService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class FoodController {

    @Autowired
    private FoodItemService foodItemService;

    // Public API: Get foods with filters
    @GetMapping("/api/foods")
    public ResponseEntity<List<FoodItemDto>> getFoods(
            @RequestParam(value = "restaurantId", required = false) Long restaurantId,
            @RequestParam(value = "query", required = false) String query) {
        List<FoodItemDto> foods = foodItemService.getFoodItems(restaurantId, query);
        return ResponseEntity.ok(foods);
    }

    // Public API: Get food detail
    @GetMapping("/api/foods/{id}")
    public ResponseEntity<FoodItemDto> getFoodById(@PathVariable("id") Long id) {
        FoodItemDto food = foodItemService.getFoodItemById(id);
        return ResponseEntity.ok(food);
    }

    // Public API: Get all unique food categories
    @GetMapping("/api/foods/categories")
    public ResponseEntity<List<String>> getCategories() {
        List<String> categories = foodItemService.getCategories();
        return ResponseEntity.ok(categories);
    }

    // Admin API: Create food item
    @PostMapping("/api/admin/foods")
    public ResponseEntity<FoodItemDto> createFoodItem(@Valid @RequestBody FoodItemDto dto) {
        FoodItemDto created = foodItemService.createFoodItem(dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // Admin API: Update food item
    @PutMapping("/api/admin/foods/{id}")
    public ResponseEntity<FoodItemDto> updateFoodItem(@PathVariable("id") Long id, @Valid @RequestBody FoodItemDto dto) {
        FoodItemDto updated = foodItemService.updateFoodItem(id, dto);
        return ResponseEntity.ok(updated);
    }

    // Admin API: Delete food item
    @DeleteMapping("/api/admin/foods/{id}")
    public ResponseEntity<Void> deleteFoodItem(@PathVariable("id") Long id) {
        foodItemService.deleteFoodItem(id);
        return ResponseEntity.noContent().build();
    }
}
