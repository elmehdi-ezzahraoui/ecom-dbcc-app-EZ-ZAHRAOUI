package org.example;

import org.example.product.entity.Product;
import org.example.product.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.math.BigDecimal;
import java.util.List;

@SpringBootApplication
public class InventoryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventoryServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner createSampleProducts(ProductRepository productRepository) {
        return args -> {
            if (productRepository.count() == 0) {
                productRepository.saveAll(List.of(
                        new Product("LAP-001", "Ordinateur portable", "Ordinateur portable 15 pouces", new BigDecimal("7999.00"), 10),
                        new Product("PHO-001", "Smartphone", "Smartphone avec écran OLED", new BigDecimal("4999.00"), 25),
                        new Product("ACC-001", "Casque audio", "Casque audio sans fil", new BigDecimal("699.00"), 40)
                ));
            }
        };
    }
}
