package com.ecommerc.controller;

import com.ecommerc.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class DeliveryBoyController {

    @Autowired
    private OrderService orderService;

    @PutMapping("/delivery/order/ship/{id}")
    public ResponseEntity<?> shipOrder(@PathVariable Long id){
        orderService.updateStatus(id, "SHIPPED");
        return ResponseEntity.ok("Order Shipped");
    }

    @PutMapping("/delivery/order/deliver/{id}")
    public ResponseEntity<?> deliverOrder(@PathVariable Long id){
        orderService.updateStatus(id, "DELIVERED");
        return ResponseEntity.ok("Order Delivered");
    }
}
