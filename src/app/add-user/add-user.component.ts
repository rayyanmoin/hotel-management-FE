import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Define interfaces
interface User {
  id?: number; // Added ID for updating existing employees
  name: string;
  email: string;
  password: string;
  role: string;
}

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css'],
  imports: [CommonModule, HttpClientModule, FormsModule],
  standalone: true
})
export class AddUserComponent{
  private addUserUrl = 'http://localhost:8080/api/users';
  private updateUserUrl = 'http://localhost:8080/api/users/update';

  user: User = {
    name: '',
    email: '',
    password: '',
    role: ''
  };
  locations: Location[] = [];
  loading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';
  editMode: boolean = false;

  constructor(private http: HttpClient, private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['user']) {
      this.user = navigation.extras.state?.['user'];
      this.editMode = true; // Set edit mode to true if user data is passed
    }
  }


  onSubmit() {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.editMode) {
      // this.updateUser();
    } else {
      this.addUser();
    }
  }

  // Add new user
  private addUser() {
    this.http.post(this.addUserUrl, this.user, { responseType: 'text' }).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response;
        this.resetForm();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to add user. Please try again.';
        console.error('Error adding user', error);
      }
    });
  }

  // Update existing user
  private updateUser() {
    this.http.put(this.updateUserUrl, this.user, { responseType: 'text' }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'User updated successfully!';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to update user. Please try again.';
        console.error('Error updating user', error);
      }
    });
  }

  // Validation method
  private isFormValid(): boolean {
    return (
      this.user.name.trim() !== '' &&
      this.user.email.trim() !== '' &&
      this.user.password.trim() !== '' &&
      this.user.role.trim() !== ''
    );
  }

  // Reset form method
  private resetForm(): void {
    this.user = {
      name: '',
      email: '',
      password: '',
      role: ''
    };
    this.editMode = false;
  }

  // Cancel edit mode
  cancelEdit() {
    this.resetForm();
    this.successMessage = '';
    this.errorMessage = '';
  }
}
