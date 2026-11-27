import { inject, Injectable } from '@angular/core';
import { Product } from '../models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService  {
  private readonly apiUrl = 'http://127.0.0.1:8000/products';
  constructor(private readonly http : HttpClient){}

  getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(`${this.apiUrl}/list/`);
  }

  getProduct(id : number) : Observable<Product>{
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

}
