import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VendorService } from '../../services/vendor.service';
@Component({
  selector: 'app-vendor-form',
  templateUrl: './vendor-form.component.html',
  styleUrls: ['./vendor-form.component.scss']
})
export class VendorFormComponent {
  vendorForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private vendorService: VendorService) {
    this.vendorForm = this.fb.group({
      companyname: ['', Validators.required],
      cacregistrationno: ['', Validators.required],
      Phone1: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      // emailaddress: ['', [Validators.required, Validators.email]],
      companyaddress: ['', Validators.required],
      accountno1: ['', Validators.required],
      accountname1: ['', Validators.required],

    });
  }

  submit() {
    if (this.vendorForm.invalid) return;

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.vendorService.addVendor(this.vendorForm.value).subscribe({
      next: () => {
        this.successMessage = '✅ Vendor created successfully!';
        this.vendorForm.reset();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = '❌ Failed to create vendor. Try again.';
        this.loading = false;
      }
    });
  }
}
