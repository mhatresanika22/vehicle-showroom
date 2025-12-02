import { Component } from '@angular/core';
import { Router, RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { S1 } from '../s1';

@Component({
  selector: 'app-test-ride',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLinkWithHref],
  templateUrl: './test-ride.html',
  styleUrl: './test-ride.css',
})
export class TestRideComponent {

  ride = {
    name: '',
    phone: '',
    vehicle: '',
    date: ''
  };

  constructor(private s1: S1, private router: Router) {}

  bookRide() {
    this.s1.bookTestRide(this.ride).subscribe(
      res => {
        alert("Test Ride Booked Successfully!");
        this.router.navigate(['/confirmation']);
      },
      err => alert("Something went wrong!")
    );
  }
}
