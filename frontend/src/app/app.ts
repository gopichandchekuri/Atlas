import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CategoryService } from './features/categories/services/category.service';
import { CategoryList } from './features/categories/pages/category-list/category-list';
import { Navbar } from './core/layout/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  constructor() {
    inject(CategoryService).getAll().subscribe((categories) => console.log(categories));

  }

}
