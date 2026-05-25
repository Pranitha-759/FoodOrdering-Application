package com.Example.FoodOrderingapplication.service;

import com.Example.FoodOrderingapplication.entity.EmailNotification;
import com.Example.FoodOrderingapplication.entity.User;
import java.util.List;

public interface EmailNotificationService {
    void sendEmail(User user, Long orderId, String emailType, String subject, String message);
    List<EmailNotification> getNotificationsForUser(Long userId);
}
