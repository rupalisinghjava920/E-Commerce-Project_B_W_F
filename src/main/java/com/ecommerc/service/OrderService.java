package com.ecommerc.service;

import com.ecommerc.dto.OrderRequestDTO;
import com.ecommerc.entity.Order;
import com.ecommerc.entity.OrderStatus;
import com.ecommerc.entity.Product;
import com.ecommerc.entity.User;
import com.ecommerc.repository.OrderRepository;
import com.ecommerc.repository.ProductRepository;
import com.ecommerc.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private OrderRepository orderRepository;

    public void saveOrders(List<OrderRequestDTO> orderDTOs) {
        for (OrderRequestDTO dto : orderDTOs) {

            System.out.println("Placing order: ProductId 1=" + dto.getProductId() + ", UserId=" + dto.getUserId());

            if (dto.getProductId() == null || dto.getUserId() == null) {
                throw new IllegalArgumentException("ProductId and UserId cannot be null");
            }

            Product product = productRepository.findById(dto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            User user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            System.out.println("Placing order: ProductId 2=" + dto.getProductId() + ", UserId=" + dto.getUserId());
            // ✅ Save the order
            Order order = new Order();
            order.setUser(user);
            order.setProduct(product);
            order.setQuantity(dto.getQuantity());
//            order.setStatus(dto.getStatus());
            order.setStatus(OrderStatus.valueOf(dto.getStatus().toUpperCase()));
//            order.setStatus(OrderStatus.valueOf(dto.getStatus()));
            order.setAddress(dto.getAddress());
            order.setOrderDate(LocalDate.now());
            System.out.println("Placing order: ProductId 3=" + dto.getProductId() + ", UserId=" + dto.getUserId());
            orderRepository.save(order);
            System.out.println("Placing order: ProductId 4=" + dto.getProductId() + ", UserId=" + dto.getUserId());
            productRepository.save(product);
        }
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUser_Id(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order updateStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(OrderStatus.valueOf(status.toUpperCase()));
        return orderRepository.save(order);
    }

//    public Order assignDeliveryBoy(Long orderId, Long deliveryBoyId) {
//        Order order = orderRepository.findById(orderId).get();
//        order.setDeliveryBoyId(deliveryBoyId);
//        return orderRepository.save(order);
//    }


}

