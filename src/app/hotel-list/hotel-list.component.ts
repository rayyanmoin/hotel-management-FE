// asset-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router'; // Import Router for navigation
import { AuthService } from '../auth.service'; // Adjust the path as needed

interface Hotel {
  id: number;
  name: string;
  description: string;
  city: string;
  address: string;
  rating: number;
}

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css'],
  imports: [CommonModule, HttpClientModule], // Add HttpClientModule here
  standalone: true
})
export class HotelListComponent {
  hotels: Hotel[] = [];
  isAdmin: boolean = false; // Track admin status

  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {
    this.getAllHotels();
  } 

  getAllHotels() {
    this.http.get<Hotel[]>("http://localhost:8080/api/hotels").subscribe({
      next: (result: Hotel[]) => {
        this.hotels = result;
      },
      error: (error) => {
        console.error('Error fetching hotels:', error);
      }
    });
  }  

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
   }

  editHotel(hotel: Hotel): void {
    console.log('Edit hotel:', hotel);
    
    // Navigate to the edit component with category data
    this.router.navigate(['/addAssets'], {
      state: { hotel }
    });
  }

}