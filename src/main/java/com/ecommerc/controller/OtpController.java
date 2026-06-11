package com.ecommerc.controller;

import com.ecommerc.service.EmailService;
import com.ecommerc.service.OtpService;
import com.ecommerc.service.SmsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Random;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class OtpController {

    @Autowired
    private OtpService otpService;
    @Autowired
    private SmsService smsService;
    @Autowired
    private EmailService emailService;

    // SEND OTP
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> req) {

        String email = req.get("email");

        String otp = String.format("%06d", new Random().nextInt(1000000));

        otpService.generateOtp(email, otp);

        emailService.sendEmail(email, "Your OTP Code", otp);

        return ResponseEntity.ok("OTP sent to Email");
    }



    // VERIFY OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> req) {

        boolean valid = otpService.verifyOtp(req.get("email"), req.get("otp"));

        return ResponseEntity.ok(valid);
    }
}

