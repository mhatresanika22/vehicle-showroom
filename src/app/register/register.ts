import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../userservice';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  constructor(private userService: UserService, private router: Router) {}

  user = {
    name: '',
    Surname: '',
    dob: '',
    gender: '',
    address: '',
    City: '',
    email: '',
    username: '',
    password: ''
  };

  onSubmit() {
    this.userService.register(this.user).subscribe(
      (res) => {
        alert("User Registered Successfully!");
        this.router.navigate(['/login']);
      },
      (err) => {
        alert("Registration Failed! Check Backend.");
      }
    );
  }
}
