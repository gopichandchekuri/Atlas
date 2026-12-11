import { Component, inject, signal } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { notBlank } from '../../../../core/validators/not-blank.validator';
import { CategoryRequest } from '../../models/category.model';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { toErrorMessage } from '../../../../core/utils/http-error.util';

const NAME_MAX_LENGTH = 500;
const DESCRIPTION_MAX_LENGTH = 1000;

@Component({
  selector: 'app-category-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm {

  private readonly formBuilder = inject(FormBuilder);
  private readonly categoryService = inject(CategoryService);
  private readonly router = inject(Router);

  protected readonly nameMaxLength = NAME_MAX_LENGTH;
  protected readonly descriptionMaxLength = DESCRIPTION_MAX_LENGTH;

  protected readonly saving = signal(false);
  protected readonly serverError = signal<string | null>(null);


  protected readonly categoryForm = this.formBuilder.nonNullable.group(
    {
      name: ['', [notBlank, Validators.maxLength(NAME_MAX_LENGTH)]],
      description: ['', [Validators.maxLength(DESCRIPTION_MAX_LENGTH)]],
    });


  protected get nameControl() {
    return this.categoryForm.controls.name;
  }

  protected get descriptionControl() {
    return this.categoryForm.controls.description;
  }


  protected onSubmit(): void {

    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    if (this.saving()) {
      return;
    }

    const formValue = this.categoryForm.getRawValue();

    const request: CategoryRequest = {
      name: formValue.name.trim(),
      description: formValue.description.trim() || null,

    }

    this.saving.set(true);
    this.serverError.set(null);

    this.categoryService.createCategory(request)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe(
        {

          next: () => this.router.navigate(['/categories']),
          error: (error: HttpErrorResponse) => this.serverError.set(toErrorMessage(error))

        }
      );


  }


}
