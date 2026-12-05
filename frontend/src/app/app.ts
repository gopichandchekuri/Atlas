import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CategoryService } from './features/categories/services/category.service';
import { CategoryList } from './features/categories/pages/category-list/category-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CategoryList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  constructor(){
    inject(CategoryService).getAll().subscribe((categories)=>console.log(categories));
    
  }

}
