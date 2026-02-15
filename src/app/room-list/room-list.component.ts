// category-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router'; // Import Router for navigation

import { AuthService } from '../auth.service'; // Adjust the path as needed

// Define the Category interface
interface Room {
  id: number;
  roomNumber: number;
  hotelName: string;
  roomTypeName: string;
  status: string;
}

@Component({
  selector: 'app-room-list',
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.css'],
  imports: [CommonModule, HttpClientModule],
  standalone: true
})
export class RoomListComponent implements OnInit {
  rooms: Room[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;

  constructor(
    private http: HttpClient,
    private router: Router, // Inject Router
    private authService: AuthService // Inject AuthService for admin check
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin(); // Check if the user is an admin
    this.getAllCategories();
  }

  getAllCategories() {
    this.loading = true;
    this.http.get<Room[]>("http://localhost:8080/api/rooms/list").subscribe({
      next: (result: Room[]) => {
        this.rooms = result;
        console.log('Rooms loaded:', this.rooms);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching categories:', error);
        this.loading = false;
      }
    });
  }

 editRoom(room: Room): void {
    console.log('Edit room:', room);

    // Navigate to the edit component with room data
    this.router.navigate(['/addCategory'], {
      state: { room }
    });
  }
}