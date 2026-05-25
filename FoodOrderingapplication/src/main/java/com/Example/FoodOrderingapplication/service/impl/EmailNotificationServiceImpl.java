package com.Example.FoodOrderingapplication.service.impl;

import com.Example.FoodOrderingapplication.entity.EmailNotification;
import com.Example.FoodOrderingapplication.entity.User;
import com.Example.FoodOrderingapplication.repository.EmailNotificationRepository;
import com.Example.FoodOrderingapplication.service.EmailNotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmailNotificationServiceImpl implements EmailNotificationService {

    private static final Logger logger = LoggerFactory.getLogger(EmailNotificationServiceImpl.class);

    @Autowired
    private EmailNotificationRepository notificationRepository;

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Override
    @Transactional
    public void sendEmail(User user, Long orderId, String emailType, String subject, String messageContent) {
        logger.info("Attempting to send SMTP email [Type: {}] to User: {} ({})", 
                emailType, user.getName(), user.getEmail());
        
        boolean sentSuccessfully = false;
        try {
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setFrom(fromEmail);
            mailMessage.setTo(user.getEmail());
            mailMessage.setSubject(subject);
            mailMessage.setText(messageContent);
            
            mailSender.send(mailMessage);
            logger.info("SMTP email successfully dispatched to {}", user.getEmail());
            sentSuccessfully = true;
        } catch (MailException ex) {
            logger.warn("SMTP email dispatch failed (falling back to logging). Reason: {}", ex.getMessage());
        } catch (Exception ex) {
            logger.warn("General SMTP exception occurred: {}", ex.getMessage());
        }

        // Always log and save notification transaction to database
        EmailNotification notification = EmailNotification.builder()
                .user(user)
                .orderId(orderId)
                .emailType(emailType)
                .subject(subject)
                .message(messageContent + (sentSuccessfully ? " [Sent via SMTP]" : " [Failed SMTP - Logged Fallback]"))
                .build();
        
        notificationRepository.save(notification);
        logger.debug("Saved EmailNotification record to database. ID: {}", notification.getId());
    }

    @Override
    public List<EmailNotification> getNotificationsForUser(Long userId) {
        return notificationRepository.findByUserIdOrderBySentAtDesc(userId);
    }
}
