package com.ecommerc.service;

import com.ecommerc.dto.CartDTO;
import com.ecommerc.entity.Cart;
import com.ecommerc.entity.Product;
import com.ecommerc.entity.User;
import com.ecommerc.repository.CartRepository;
import com.ecommerc.repository.ProductRepository;
import com.ecommerc.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
 
import java.util.List;

@Service
public class CartService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CartRepository cartRepository;

    public Cart addToCart(CartDTO cartDTO) {
        // Fetch user and product using ID
        User user = userRepository.findById(cartDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        System.out.println("USER ID: " + cartDTO.getUserId());
        Product product = productRepository.findById(cartDTO.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));
        System.out.println("PRODUCT ID: " + cartDTO.getProductId());

        // Create and populate Cart entity
        Cart cart = new Cart();
        cart.setUser(user);
        cart.setProduct(product);
        cart.setQuantity(cartDTO.getQuantity());
        // Save to DB
        return cartRepository.save(cart);
    }

    public List<Cart>  getAllCart(){
        return cartRepository.findAll();
    }

    public List<Cart> getCartByUser(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public void removeFromCart(Long id) {
        cartRepository.deleteById(id);
    }

//    @Transactional
//    public void clearCartByUserId(Long userId) {
//        cartRepository.deleteByUserId(userId);
//    }


}
