import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import type { Category, Paginated, Product } from '../models';


@Injectable({
  providedIn: 'root',
})
export class ProductService  {
  private readonly apiUrl = `${environment.apiUrl}/products`;
  constructor(private readonly http : HttpClient){}

  getProducts(): Observable<Product[]>{
    return this.http
    .get<Paginated<Product>>(`${this.apiUrl}/list/`)
    .pipe(map((page) => page.results));
  }

  getProduct(id : number) : Observable<Product>{
    return this.http.get<Product>(`${this.apiUrl}/${id}/`);
  }
  getCategories(): Observable<Category[]>{
    return this.http.get<Category[]>(`${this.apiUrl}/categories/`)
  }

}
