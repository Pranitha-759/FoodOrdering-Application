package com.Example.FoodOrderingapplication.controller;

import com.Example.FoodOrderingapplication.dto.RestaurantDto;
import com.Example.FoodOrderingapplication.service.RestaurantService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    // Public API: Browse active restaurants
    @GetMapping("/api/restaurants")
    public ResponseEntity<List<RestaurantDto>> getAllRestaurants(@RequestParam(value = "query", required = false) String query) {
        List<RestaurantDto> restaurants = restaurantService.getAllRestaurants(query);
        return ResponseEntity.ok(restaurants);
    }

    // Public API: Get restaurant details
    @GetMapping("/api/restaurants/{id}")
    public ResponseEntity<RestaurantDto> getRestaurantById(@PathVariable("id") Long id) {
        RestaurantDto restaurant = restaurantService.getRestaurantById(id);
        return ResponseEntity.ok(restaurant);
    }

    // Admin API: Create restaurant
    @PostMapping("/api/admin/restaurants")
    public ResponseEntity<RestaurantDto> createRestaurant(@Valid @RequestBody RestaurantDto dto) {
        RestaurantDto created = restaurantService.createRestaurant(dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // Admin API: Update restaurant
    @PutMapping("/api/admin/restaurants/{id}")
    public ResponseEntity<RestaurantDto> updateRestaurant(@PathVariable("id") Long id, @Valid @RequestBody RestaurantDto dto) {
        RestaurantDto updated = restaurantService.updateRestaurant(id, dto);
        return ResponseEntity.ok(updated);
    }

    // Admin API: Delete restaurant
    @DeleteMapping("/api/admin/restaurants/{id}")
    public ResponseEntity<Void> deleteRestaurant(@PathVariable("id") Long id) {
        restaurantService.deleteRestaurant(id);
        return ResponseEntity.noContent().build();
    }

    // Admin API: Toggle active status
    @PatchMapping("/api/admin/restaurants/{id}/status")
    public ResponseEntity<RestaurantDto> updateRestaurantStatus(@PathVariable("id") Long id, @RequestParam("active") boolean active) {
        RestaurantDto updated = restaurantService.updateStatus(id, active);
        return ResponseEntity.ok(updated);
    }
}
