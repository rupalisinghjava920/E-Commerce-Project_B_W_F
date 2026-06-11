package com.ecommerc.repository;

import com.ecommerc.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BrandRepository extends JpaRepository<Brand,Long> {
    List<Brand> findByCategoryCategoryId(Long categoryId);
    Optional<Brand> findByBrandName(String brandName);

    boolean existsByCategoryCategoryId(Long categoryId);
}
