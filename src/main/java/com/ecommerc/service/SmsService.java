package com.ecommerc.service;

import org.springframework.stereotype.Service;

@Service
public class SmsService {

    // Mock SMS sending method
    public void sendSms(String phone, String message) {
        System.out.println("SMS to " + phone + ": " + message);
        // You can integrate with Twilio, MSG91, etc., here later
    }
}
