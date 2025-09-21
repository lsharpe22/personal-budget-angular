import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, Observable } from 'rxjs';
import { tap, shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private cache: any = null;
  private apiUrl = 'http://localhost:3000/budget';

  constructor(private http: HttpClient) {}

  // returns cached value if available, otherwise calls API and caches result
  getBudget(): Observable<any> {
    if (this.cache) {
      return of(this.cache);
    }
    return this.http.get<any>(this.apiUrl).pipe(
      tap(res => this.cache = res),
      shareReplay(1)
    );
  }

  // Optional: force refresh
  refreshBudget(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      tap(res => this.cache = res),
      shareReplay(1)
    );
  }
}
