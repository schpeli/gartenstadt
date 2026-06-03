import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  getData<T>(url: string, type: string): Observable<T> {
    return this.http.get(url).pipe(
      map((data: any) => data[type] as T)
    );
  }
}
