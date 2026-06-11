package com.ecommerc.repository;

import com.ecommerc.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category,Long> {
//    boolean existsByCategoryCategoryId(Long categoryId);

    Optional<Category> findByName(String name);



}
