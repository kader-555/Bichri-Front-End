import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Product,
  Category,
  City,
  ProductImage,
  Paginated,
  ProductPayload,
  ProductFilters,
  LikeState,
  PriceRange
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class ProductService  {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/products`;
  
  // ------- Reads -------
  getProducts(filters: ProductFilters = {}): Observable<Paginated<Product>>{
    return this.http
    .get<Paginated<Product>>(`${this.baseUrl}/list/`,{
      params : this.toParams(filters)
    })
  }

  getProduct(id : number) : Observable<Product>{
    return this.http.get<Product>(`${this.baseUrl}/${id}/`);
  }
  getCategories(): Observable<Category[]>{
    return this.http.get<Category[]>(`${this.baseUrl}/categories/`)
  }

  getCities() : Observable<City[]>{
    return this.http.get<City[]>(`${this.baseUrl}/cities/`)
  }

  getPriceRange(): Observable<PriceRange> {
    return this.http.get<PriceRange>(`${this.baseUrl}/price-range/`);
  }
  // --------- Writes ---------
  createProduct(payload : ProductPayload) : Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/list/`,payload);
  }

  updateProduct(id : number, changes : Partial<ProductPayload>): Observable<Product>{
    return this.http.patch<Product>(`${this.baseUrl}/${id}/`,changes);
  }

  deleteProduct(id : number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`);
  }

  uploadImage(productId : number, file : File, position = 0): Observable<ProductImage>{
    const formData = new FormData();
    formData.append('image',file);
    formData.append('position',String(position));
    return this.http.post<ProductImage>(`${this.baseUrl}/${productId}/images/`, formData);
  }
  
  updateImagePosition(imageId: number, position: number): Observable<ProductImage> {
    return this.http.patch<ProductImage>(`${this.baseUrl}/images/${imageId}/`, { position });
  }

  deleteImage(imageId : number) : Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/images/${imageId}/`)
  }

  likeProduct(id: number): Observable<LikeState> {
    return this.http.post<LikeState>(`${this.baseUrl}/${id}/like/`, {});
  }

  unlikeProduct(id: number): Observable<LikeState> {
    return this.http.delete<LikeState>(`${this.baseUrl}/${id}/like/`);
  }
  // --------- Helpers --------- 
  private toParams(filters : ProductFilters) : HttpParams{
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value != null && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return params;
  }
}
