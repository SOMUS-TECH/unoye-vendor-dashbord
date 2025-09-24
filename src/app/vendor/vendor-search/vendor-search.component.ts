import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-vendor-search',
  templateUrl: './vendor-search.component.html',
  styleUrls: ['./vendor-search.component.scss']
})
export class VendorSearchComponent {
  q: string = '';
  vendors: any[] = [];
  displayedColumns: string[] = ['id', 'companyname', 'emailaddress', 'phone1', 'accountno1', 'accountname1'];

  constructor(private http: HttpClient) {}

  searchVendor() {
    if (!this.q.trim()) {
      return;
    }

    this.http.get<any>(`${environment.apiUrl}/expense/vendor?name=${encodeURIComponent(this.q)}`, {
      headers: { 
        'Cache-Control': 'no-cache', 
        'Authorization': `Bearer ${environment.bearToken}` 
      }
    })
    .subscribe({
      next: (res: any) => {
        this.vendors = res?.data?.vendor || [];
      },
      error: (err) => {
        console.error('Error fetching vendors', err);
      }
    });
  }
}
