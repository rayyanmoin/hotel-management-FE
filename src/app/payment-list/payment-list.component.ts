import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; // Adjust the path as needed

// Define the Location interface
interface Payment {
  id: number;
  bookingId: number;
  amount: number;
  method: string;
  status: string;
  paymentDate: string;
}

@Component({
  selector: 'app-payment-list',
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.css'],
  imports: [CommonModule, HttpClientModule],
  standalone: true
})
export class PaymentListComponent implements OnInit {
  payments: Payment[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;
  private apiUrl = 'http://localhost:8080/api/payments';
  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin(); // Check if the user is an admin
    this.getPayments();
  }

  getPayments() {
    this.loading = true;
    this.http.get<Payment[]>(this.apiUrl).subscribe({
      next: (result: Payment[]) => {
        this.payments = result;
        console.log('Payments loaded:', this.payments);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching payments:', error);
        this.loading = false;
      }
    });
  }

  editPayment(payment: Payment) {
    console.log('Edit payment:', payment);
    // Implement edit functionality here
    this.router.navigate(['/addPayment'], {
      state: { payment }
    });
  }
}