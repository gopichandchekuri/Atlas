import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { API_BASE_URL } from "../../../core/config/api.config";
import { Observable } from "rxjs";
import { Product, ProductRequest } from "../models/product.model";


@Injectable({ providedIn: 'root' })
export class ProductService {
    private readonly http = inject(HttpClient);
    private readonly url = `${API_BASE_URL}/products`;


    getAll(categoryId: number | null = null): Observable<Product[]> {
        let params = new HttpParams();
        if (categoryId !== null) {
            params = params.set('categoryId', categoryId);
        }
        return this.http.get<Product[]>(this.url, { params });
    }

    createProduct(request:ProductRequest):Observable<Product>{
        return this.http.post<Product>(this.url,request);

    }

    getById(id:number):Observable<Product>{
        return this.http.get<Product>(`${this.url}/${id}`);

    }

    update(id:number,request:ProductRequest):Observable<Product>{
        return this.http.put<Product>(`${this.url}/${id}`,request);

    }


}

