import { Component } from '@angular/core';
import { S1 } from '../s1';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Router, RouterLink, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-delete-car',
  imports: [CommonModule, FormsModule,RouterLinkWithHref,RouterLink],
  templateUrl: './delete-car.html',
  styleUrl: './delete-car.css'
})
export class DeleteCar {

  carId: any = '';

  constructor(private s1: S1 , private router: Router) {}

  deleteCar() {
    this.s1.deleteCar(this.carId).subscribe(
      res => {
        alert("Car Deleted Successfully!");
        this.router.navigate(['/cardetails']);   // ✅ redirect added
      },
      err => alert("Invalid ID")
    );
  }
}
