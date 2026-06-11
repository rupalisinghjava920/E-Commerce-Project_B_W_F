package com.ecommerc.repository;

import com.ecommerc.entity.Order;
import com.ecommerc.entity.OrderStatus;
import com.ecommerc.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByStatus(OrderStatus status);
    List<Order> findByUser_Id(Long userId);

    @Query("SELECT COUNT(o) > 0 FROM Order o WHERE o.product.id = :productId")
    boolean existsByProductId(@Param("productId") Long productId);
    List<Order> findByDeliveryBoy_Id(Long id);

    // In CartRepository
    boolean existsByProduct(Product product);

}

