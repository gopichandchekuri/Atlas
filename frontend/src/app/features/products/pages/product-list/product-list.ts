import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CategoryService } from '../../../categories/services/category.service';
import { Category } from '../../../categories/models/category.model';
import { toErrorMessage } from '../../../../core/utils/http-error.util';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly router = inject(Router);

  readonly categoryId = input<string>();

  protected readonly products = signal<Product[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  private readonly retryCount = signal(0);

  protected readonly selectedCategoryId = computed(() => {
    const parsedId = Number(this.categoryId());
    return Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;
  });

  protected readonly selectedCategoryName = computed(() => {
    const selectedId = this.selectedCategoryId();
    return this.categories().find((category) => category.id === selectedId)?.name ?? null;
  });

  protected readonly sortedProducts = computed(() =>
    [...this.products()].sort((a, b) => a.name.localeCompare(b.name))
  );

  protected readonly activeProductCount = computed(() =>
    this.products().filter((product) => product.status === 'ACTIVE').length
  );

  private readonly productRequest = computed(() => ({
    categoryId: this.selectedCategoryId(),
    attempt: this.retryCount(),
  }));

  constructor() {
    this.loadCategoriesForFilter();
    this.listenForProductRequests();
  }

  protected onCategoryChange(selectedValue: string): void {
    this.router.navigate(['/products'], {
      queryParams: { categoryId: selectedValue || null },
    });
  }

  protected retry(): void {
    this.retryCount.update((count) => count + 1);
  }

  private loadCategoriesForFilter(): void {
    this.categoryService.getAll()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (data) => this.categories.set(data),
        error: () => this.categories.set([]),
      });
  }

  private listenForProductRequests(): void {
    toObservable(this.productRequest)
      .pipe(
        switchMap(({ categoryId }) => {
          this.loading.set(true);
          this.errorMessage.set(null);
          return this.productService.getAll(categoryId).pipe(
            catchError((error: HttpErrorResponse) => {
              this.errorMessage.set(toErrorMessage(error));
              return of<Product[]>([]);
            }),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe((data) => {
        this.products.set(data);
        this.loading.set(false);
      });
  }
}