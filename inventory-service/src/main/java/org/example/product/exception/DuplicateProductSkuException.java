package org.example.product.exception;

public class DuplicateProductSkuException extends RuntimeException {

    public DuplicateProductSkuException(String sku) {
        super("A product with SKU '" + sku + "' already exists");
    }
}
