package com.ecommerc.repository;

import com.ecommerc.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product,Long> {
    boolean existsByCategoryCategoryId(Long categoryId);
    boolean existsByBrandBrandId(Long brandId);

//    List<Product> findByIsActiveTrue();
}
