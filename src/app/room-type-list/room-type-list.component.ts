// supplier-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; // Adjust the path as needed

// Define the RoomType interface
interface RoomType {
  id: number;
  name: string;
  description: string;
  basePrice: string;
  amenities: string;
}

@Component({
  selector: 'app-room-type-list',
  templateUrl: './room-type-list.component.html',
  styleUrls: ['./room-type-list.component.css'],
  imports: [CommonModule, HttpClientModule], // Add HttpClientModule for HTTP requests
  standalone: true
})
export class RoomTypeListComponent implements OnInit {
  roomTypes: RoomType[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;
  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin(); // Check if the user is an admin
    this.getAllRoomTypes();
  }

  getAllRoomTypes() {
    this.loading = true;
    this.http.get<RoomType[]>("http://localhost:8080/api/room-types").subscribe({
      next: (result: RoomType[]) => {
        this.roomTypes = result;
        console.log('Room Types loaded:', this.roomTypes);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching room types:', error);
        this.loading = false;
      }
    });
  }

  editRoomType(roomType: RoomType): void {
    console.log('Edit room type:', roomType);
    // Implement edit functionality here
    this.router.navigate(['/addSupplier'], {
      state: { roomType }
    });
  }
}