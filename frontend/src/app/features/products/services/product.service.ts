import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { API_BASE_URL } from "../../../core/config/api.config";
import { Observable } from "rxjs";
import { Product } from "../models/product.model";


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


}

