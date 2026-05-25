package com.Example.FoodOrderingapplication.repository;

import com.Example.FoodOrderingapplication.entity.EmailNotification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EmailNotificationRepository extends JpaRepository<EmailNotification, Long> {
    List<EmailNotification> findByUserIdOrderBySentAtDesc(Long userId);
}
