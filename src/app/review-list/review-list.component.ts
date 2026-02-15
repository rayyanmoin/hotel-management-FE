import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; // Adjust the path as needed

// Define the Location interface
interface Review {
  id: number;
  bookingId: number;
  name: string;
  hotelName: string;
  rating: number;
  comment: string;
}

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.css'],
  imports: [CommonModule, HttpClientModule],
  standalone: true
})
export class ReviewListComponent implements OnInit {
  reviews: Review[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;
  private apiUrl = 'http://localhost:8080/api/reviews/listDTO';
  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin(); // Check if the user is an admin
    this.getReviews();
  }

  getReviews() {
    this.loading = true;
    this.http.get<Review[]>(this.apiUrl).subscribe({
      next: (result: Review[]) => {
        this.reviews = result;
        console.log('Reviews loaded:', this.reviews);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching reviews:', error);
        this.loading = false;
      }
    });
  }

  editReview(review: Review) {
    console.log('Edit review:', review);
    // Implement edit functionality here
    this.router.navigate(['/addReview'], {
      state: { review }
    });
  }
}