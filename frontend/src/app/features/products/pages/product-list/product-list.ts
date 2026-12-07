import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { HttpErrorResponse } from '@angular/common/http';
import { toErrorMessage } from '../../../../core/utils/http-error.util';
import { finalize } from 'rxjs';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  private readonly productService = inject(ProductService);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly sortedProducts = computed(() =>
    [...this.products()].sort((a, b) => a.name.localeCompare(b.name))
  );

  protected readonly activeProductCount = computed(() =>
    this.products().filter((product) => product.status === 'ACTIVE').length
  );



  ngOnInit(): void {
    this.loadProducts();
  }


  protected loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.productService.getAllProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe(
        {
          next: (data) => this.products.set(data),
          error: (err: HttpErrorResponse) => this.errorMessage.set(toErrorMessage(err)),

        }
      );

  }

}
