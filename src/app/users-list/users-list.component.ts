// employee-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; // Adjust the path as needed

// Update the Users interface to match the new API response
interface Users {
  id: number;
  name: string;
  email: string;
  password: number;
  role: string;
}

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
  imports: [CommonModule, HttpClientModule],
  standalone: true
})
export class UsersListComponent implements OnInit {
  users: Users[] = [];
  isAdmin: boolean = false; // Track admin status
  loading: boolean = true;
  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.getAllUsers();
  }

  getAllUsers() {
    this.loading = true;
    this.http.get<Users[]>("http://localhost:8080/api/users").subscribe({
      next: (result: Users[]) => {
        this.users = result;
        console.log('Users loaded:', this.users);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        this.loading = false;
      }
    });
  }

  editUser(user: Users): void {
    console.log('Edit user:', user);
    // Add your edit functionality here
    this.router.navigate(['/addEmployee'], {
      state: { user }
    });
  }
}