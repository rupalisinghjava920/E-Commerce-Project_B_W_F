package com.ecommerc.controller;


import com.ecommerc.dto.CartDTO;
import com.ecommerc.entity.Cart;
import com.ecommerc.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {


    @Autowired
    private CartService cartService;

        @PostMapping("/add")
        public ResponseEntity<?> addToCart(@RequestBody CartDTO cartDTO) {
            try {
                Cart savedCart = cartService.addToCart(cartDTO);
                return ResponseEntity.ok(savedCart);
            } catch (Exception e) {
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
//                return ResponseEntity.status(HttpStatus.CREATED).body("Product added to cart successfully!");
            }

        }
    @GetMapping("/getAllCart")
    public ResponseEntity<?> getAllCart(){
        List<Cart> carts=cartService.getAllCart();
        return ResponseEntity.ok(carts);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getCartByUserId(@PathVariable Long userId) {
        List<Cart> carts = cartService.getCartByUser(userId);
        if (carts.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart is empty");
        }

        return ResponseEntity.ok(carts);
}

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<String> removeCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.ok("Item removed from cart");
    }

}
