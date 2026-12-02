import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Product } from './product.model';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  standalone: false,
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  products: Product[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.status === 0
          ? 'Le service inventory-service ne répond pas. Vérifiez qu’il est démarré sur le port 8081, puis réessayez.'
          : `Impossible de charger les produits (erreur HTTP ${error.status}).`;
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
