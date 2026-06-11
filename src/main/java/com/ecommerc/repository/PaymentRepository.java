package com.ecommerc.repository;

import com.ecommerc.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.RequestBody;

@Repository
public interface PaymentRepository extends JpaRepository<Payment,Long> {
}
