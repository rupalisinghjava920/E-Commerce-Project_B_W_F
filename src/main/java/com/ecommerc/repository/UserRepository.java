package com.ecommerc.repository;

import com.ecommerc.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Long> {
    Optional<User> findByEmail(String email);
    List<User> findByAuthorities_Authority(String authority);

    Optional<User> findByPhoneNo(String phoneNo);

}
