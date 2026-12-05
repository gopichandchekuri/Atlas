import { Component, computed, inject, signal } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorResponse } from '../../../../core/models/error-response.model';

@Component({
  selector: 'app-category-list',
  imports: [],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {

  private readonly categoryService=inject(CategoryService);

  protected readonly categories=signal<Category[]>([]);
  protected readonly loading=signal(false);
  protected readonly errorMessage=signal<string| null>(null);

  protected readonly sortedCategories=computed(
    ()=> [...this.categories()].sort((a,b)=>a.name.localeCompare(b.name))
  );


ngOnInit(){
  this.loadCategories();
  
}

protected loadCategories():void{
  this.loading.set(true);
  this.errorMessage.set(null);
  this.categoryService.getAll()
    .pipe(finalize(()=>this.loading.set(false)))
    .subscribe({
        next: (data) => this.categories.set(data),
        error: (err: HttpErrorResponse) => this.errorMessage.set(this.toMessage(err)),
      });

    }


    private toMessage(err:HttpErrorResponse):string{

      if(err.status===0){
        return 'Cannot reach the server. Is the backend running?';

      }
      const body=err.error as ErrorResponse | null;
      return body?.message??'something went wrong ,please try again.';

    }







}
