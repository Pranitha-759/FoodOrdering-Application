package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.dto.FoodItemDto;
import java.util.List;

public interface FoodItemService {
    FoodItemDto createFoodItem(FoodItemDto dto);
    FoodItemDto updateFoodItem(Long id, FoodItemDto dto);
    void deleteFoodItem(Long id);
    FoodItemDto getFoodItemById(Long id);
    List<FoodItemDto> getFoodItems(Long restaurantId, String query);
    List<String> getCategories();
}
