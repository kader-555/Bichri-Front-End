import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type { Rating, SellerProfile } from '../models';

@Injectable({
  providedIn: 'root',
})
export class SellerService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/accounts`;

  /** GET /accounts/users/<id>/: public profile, with its ratings and comments. */
  getSeller(id: number): Observable<SellerProfile> {
    return this.http.get<SellerProfile>(`${this.apiUrl}/users/${id}/`);
  }

  /** POST /accounts/ratings/. The server sets the reviewer from the token. */
  rate(sellerId: number, score: number, comment: string): Observable<Rating> {
    return this.http.post<Rating>(`${this.apiUrl}/ratings/`, {
      seller_id: sellerId,
      score,
      comment,
    });
  }
}
