package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.dto.FoodItemDto;
import com.Example.FoodOrderingapplication.entity.FoodItem;
import com.Example.FoodOrderingapplication.entity.Restaurant;
import com.Example.FoodOrderingapplication.exception.ResourceNotFoundException;
import com.Example.FoodOrderingapplication.repository.FoodItemRepository;
import com.Example.FoodOrderingapplication.repository.RestaurantRepository;
import com.Example.FoodOrderingapplication.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FoodItemServiceImpl implements FoodItemService {

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Override
    @Transactional
    public FoodItemDto createFoodItem(FoodItemDto dto) {
        Restaurant restaurant = restaurantRepository.findById(dto.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + dto.getRestaurantId()));

        FoodItem foodItem = FoodItem.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .price(dto.getPrice())
                .category(dto.getCategory())
                .imageUrl(dto.getImageUrl())
                .available(dto.isAvailable())
                .restaurant(restaurant)
                .build();

        FoodItem saved = foodItemRepository.save(foodItem);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public FoodItemDto updateFoodItem(Long id, FoodItemDto dto) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem not found with id: " + id));

        Restaurant restaurant = restaurantRepository.findById(dto.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found with id: " + dto.getRestaurantId()));

        foodItem.setName(dto.getName());
        foodItem.setDescription(dto.getDescription());
        foodItem.setPrice(dto.getPrice());
        foodItem.setCategory(dto.getCategory());
        foodItem.setImageUrl(dto.getImageUrl());
        foodItem.setAvailable(dto.isAvailable());
        foodItem.setRestaurant(restaurant);

        FoodItem updated = foodItemRepository.save(foodItem);
        return mapToDto(updated);
    }

    @Override
    @Transactional
    public void deleteFoodItem(Long id) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem not found with id: " + id));
        foodItemRepository.delete(foodItem);
    }

    @Override
    public FoodItemDto getFoodItemById(Long id) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem not found with id: " + id));
        return mapToDto(foodItem);
    }

    @Override
    public List<FoodItemDto> getFoodItems(Long restaurantId, String query) {
        List<FoodItem> items;
        if (restaurantId != null) {
            items = foodItemRepository.findByRestaurantId(restaurantId);
        } else if (StringUtils.hasText(query)) {
            items = foodItemRepository.searchAvailableFoodItems(query);
        } else {
            items = foodItemRepository.findAll();
        }
        return items.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<String> getCategories() {
        return foodItemRepository.findUniqueCategories();
    }

    private FoodItemDto mapToDto(FoodItem item) {
        FoodItemDto dto = new FoodItemDto();
        dto.setId(item.getId());
        dto.setName(item.getName());
        dto.setDescription(item.getDescription());
        dto.setPrice(item.getPrice());
        dto.setCategory(item.getCategory());
        dto.setImageUrl(item.getImageUrl());
        dto.setAvailable(item.isAvailable());
        dto.setRestaurantId(item.getRestaurant().getId());
        dto.setRestaurantName(item.getRestaurant().getRestaurantName());
        dto.setCreatedAt(item.getCreatedAt());
        return dto;
    }
}
