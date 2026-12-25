import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../../categories/services/category.service';
import { ProductService } from '../../services/product.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category } from '../../../categories/models/category.model';
import { finalize, forkJoin, Observable, of } from 'rxjs';
import { Product, ProductRequest } from '../../models/product.model';
import { toErrorMessage } from '../../../../core/utils/http-error.util';
import { HttpErrorResponse } from '@angular/common/http';
import { notBlank } from '../../../../core/validators/not-blank.validator';
import { maxDecimals } from '../../../../core/validators/max-decimals.validator';


const SKU_PATTERN = /^[A-Za-z0-9-]{3,40}$/;
const NAME_MAX_LENGTH = 150;
const DESCRIPTION_MAX_LENGTH = 1000;
const PRICE_MIN = 0.01;
const PRICE_MAX = 10_000_000;
@Component({
  selector: 'app-product-form',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})

export class ProductForm implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly categoryService = inject(CategoryService);
  private readonly productService = inject(ProductService);

  readonly id = input<string>();

  protected readonly nameMaxLength = NAME_MAX_LENGTH;
  protected readonly descriptionMaxLength = DESCRIPTION_MAX_LENGTH;
  protected readonly priceMin = PRICE_MIN;
  protected readonly priceMax = PRICE_MAX;

  protected readonly loading = signal(false);
  protected readonly loadError = signal<string | null>(null);
  protected readonly saving = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly categories = signal<Category[]>([]);
  protected readonly originalCategoryId = signal<number | null>(null);

  protected readonly isEditMode = computed(() => this.id() !== undefined);

  protected readonly productId = computed(() => {
    const parseId = Number(this.id());
    return Number.isInteger(parseId) && parseId > 0 ? parseId : null;
  }
  );

  protected readonly selectableCategories = computed(() =>
    this.categories()
      .filter((category) => category.status === 'ACTIVE' || category.id === this.originalCategoryId())
      .sort((a, b) => a.name.localeCompare(b.name))
  );

  protected readonly productForm = this.formBuilder.nonNullable.group({
    sku: ['', [notBlank, Validators.pattern(SKU_PATTERN)]],
    name: ['', [notBlank, Validators.maxLength(NAME_MAX_LENGTH)]],
    description: ['', [Validators.maxLength(DESCRIPTION_MAX_LENGTH)]],
    price: [null as number | null, [
      Validators.required,
      Validators.min(PRICE_MIN),
      Validators.max(PRICE_MAX),
      maxDecimals(2),
    ]],
    categoryId: [null as number | null, [Validators.required]],

  }
  );


  protected readonly controls = this.productForm.controls;


  ngOnInit(): void {
    if (this.isEditMode() && this.productId() === null) {
      this.loadError.set('Invalid product Id.')
      return
    }
    this.loadPageData();

  }

  protected onSubmit(): void {

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    if (this.saving()) {
      return;
    }

    if (this.isEditMode() && this.productForm.pristine) {
      this.router.navigate(['/products']);
      return;

    }

    const formValue = this.productForm.getRawValue();

    const request: ProductRequest = {
      sku: formValue.sku.trim().toUpperCase(),
      name: formValue.name.trim(),
      description: formValue.description.trim() || null,
      categoryId: formValue.categoryId!,
      price: formValue.price!,
    };

    const productId = this.productId();
    const save$: Observable<Product> = productId !== null ?
      this.productService.update(productId, request)
      : this.productService.createProduct(request);

    this.saving.set(true);
    this.serverError.set(null);

    save$
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe(
        {
          next: () => this.router.navigate(['/products']),
          error: (error: HttpErrorResponse) => this.serverError.set(toErrorMessage(error)),

        });

  }

  private loadPageData(): void {
    const productId = this.productId();
    const product$: Observable<Product | null> = productId !== null ?
      this.productService.getById(productId) : of(null);

    this.loading.set(true);

    forkJoin({
      categories: this.categoryService.getAll(),
      product: product$,
    }
    )
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ categories, product }) => {
          this.categories.set(categories);
          if (product) {
            this.fillForm(product);
          }

        },

        error: (error: HttpErrorResponse) => this.loadError.set(toErrorMessage(error)),

      }
      );
  }

  private fillForm(product: Product): void {
    this.originalCategoryId.set(product.categoryId);
    this.productForm.setValue({
      sku: product.sku,
      name: product.name,
      description: product.description ?? '',
      price: product.price,
      categoryId: product.categoryId,

    });

  }


}
