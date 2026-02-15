import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; // Adjust the path as needed

// Define the Location interface
interface Bookings {
  id: number;
  userName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: string;
}

@Component({
  selector: 'app-bookings-list',
  templateUrl: './bookings-list.component.html',
  styleUrls: ['./bookings-list.component.css'],
  imports: [CommonModule, HttpClientModule],
  standalone: true
})
export class BookingsListComponent implements OnInit {
  bookings: Bookings[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;
  private apiUrl = 'http://localhost:8080/api/bookings/list';
  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin(); // Check if the user is an admin
    this.getBookings();
  }

  getBookings() {
    this.loading = true;
    this.http.get<Bookings[]>(this.apiUrl).subscribe({
      next: (result: Bookings[]) => {
        this.bookings = result;
        console.log('Bookings loaded:', this.bookings);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching bookings:', error);
        this.loading = false;
      }
    });
  }

  editLocation(location: Location) {
    console.log('Edit location:', location);
    // Implement edit functionality here
    this.router.navigate(['/addLocation'], {
      state: { location }
    });
  }
}