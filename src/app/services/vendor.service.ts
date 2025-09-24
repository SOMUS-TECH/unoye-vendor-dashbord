import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VendorService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  addVendor(vendor: { name: string; email: string; phone: string }) {

    return this.http.post(`${this.api}/expense/vendor`, vendor, {
      headers: { 'Authorization': `Bearer ${environment.bearToken}` }
    });
  }

  searchVendor(name: string) {
    return this.http.get(`${this.api}/expense/vendors?name=${encodeURIComponent(name)}`, {
      headers: { 'Authorization': `Bearer ${environment.bearToken}` }
    });
  }
}
