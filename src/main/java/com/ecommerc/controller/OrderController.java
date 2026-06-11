package com.ecommerc.controller;

import com.ecommerc.dto.OrderRequestDTO;
import com.ecommerc.entity.Order;
import com.ecommerc.entity.OrderStatus;
import com.ecommerc.entity.User;
import com.ecommerc.repository.OrderRepository;
import com.ecommerc.repository.UserRepository;
import com.ecommerc.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderService orderService;
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/place")
    public ResponseEntity<String> placeOrders(@RequestBody List<OrderRequestDTO> orders) {
        orderService.saveOrders(orders);
        return ResponseEntity.ok("Orders placed successfully!");
    }


    @GetMapping("/allOrder")
    public ResponseEntity<?> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }


    //user  id get code
    @GetMapping("/user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable Long userId) {
        return orderRepository.findByUser_Id(userId);
    }


    //status code
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {

        String statusString = payload.get("status");

        if (statusString == null) {
            return ResponseEntity.badRequest().body("Status is required");
        }

        try {
            OrderStatus status = OrderStatus.valueOf(statusString.toUpperCase());

            Optional<Order> optionalOrder = orderRepository.findById(id);

            if (!optionalOrder.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
            }

            Order order = optionalOrder.get();
            order.setStatus(status);
            orderRepository.save(order);

            return ResponseEntity.ok(order);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid status: " + statusString);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Server error");
        }
    }


    @GetMapping("/status/{status}")
    public ResponseEntity<List<Order>> getOrdersByStatus(@PathVariable String status) {
        try {
            OrderStatus orderStatus = OrderStatus.valueOf(status.toUpperCase());
            List<Order> orders = orderRepository.findByStatus(orderStatus);
            return ResponseEntity.ok(orders);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/delivery-boy/{id}")
    public List<Order> getOrders(@PathVariable Long id) {
        return orderRepository.findByDeliveryBoy_Id(id);
    }

    @PutMapping("/assign")
    public ResponseEntity<?> assignOrder(@RequestBody Map<String, Long> payload) {

        Long orderId = payload.get("orderId");
        Long deliveryBoyId = payload.get("deliveryBoyId");

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        User deliveryBoy = userRepository.findById(deliveryBoyId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println("Assigning DeliveryBoy ID: " + deliveryBoy.getId());

        order.setDeliveryBoy(deliveryBoy);

        Order saved = orderRepository.save(order);

        System.out.println("Saved DeliveryBoy ID: " + saved.getDeliveryBoy().getId());

        return ResponseEntity.ok(saved);
    }
}

