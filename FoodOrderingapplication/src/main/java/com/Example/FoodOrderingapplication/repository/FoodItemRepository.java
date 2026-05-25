package com.Example.FoodOrderingapplication.repository;

import com.Example.FoodOrderingapplication.entity.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
    List<FoodItem> findByRestaurantId(Long restaurantId);
    List<FoodItem> findByRestaurantIdAndAvailable(Long restaurantId, boolean available);
    
    @Query("SELECT DISTINCT f.category FROM FoodItem f")
    List<String> findUniqueCategories();
    
    @Query("SELECT f FROM FoodItem f WHERE f.available = true AND " +
           "(LOWER(f.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(f.description) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(f.category) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<FoodItem> searchAvailableFoodItems(@Param("query") String query);
}
