package com.ecommerc.controller;

import com.ecommerc.dto.PaymentDto;
import com.ecommerc.entity.Payment;
import com.ecommerc.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;
    @PostMapping("/save")
    public ResponseEntity<String> savePayment(@RequestBody PaymentDto paymentDto) {
        Payment payment = new Payment();
        payment.setUserId(paymentDto.getUserId());
        payment.setMethod(paymentDto.getPaymentMethod());
        payment.setTotalAmount(paymentDto.getTotalAmount());
        payment.setStatus(paymentDto.getStatus());
        paymentRepository.save(payment);
        return ResponseEntity.ok("Payment successful");
    }

}
