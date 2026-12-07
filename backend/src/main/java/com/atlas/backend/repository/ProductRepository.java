package com.atlas.backend.repository;

import com.atlas.backend.entity.Product;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product,Long> {
    boolean existsBySku(String sku);
    boolean existsBySkuAndIdNot(String sku,Long id);

    @EntityGraph(attributePaths = "category")
    List<Product> findByCategoryId(Long categoryId);
}
