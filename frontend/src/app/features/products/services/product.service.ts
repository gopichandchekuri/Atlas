import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { API_BASE_URL } from "../../../core/config/api.config";
import { Observable } from "rxjs";
import { Product } from "../models/product.model";


@Injectable({providedIn:'root'})
export class ProductService{
    private readonly http=inject(HttpClient);
    private readonly url=`${API_BASE_URL}/products`;

    getAllProducts():Observable<Product[]>{
        return this.http.get<Product[]>(this.url);

    }

}

