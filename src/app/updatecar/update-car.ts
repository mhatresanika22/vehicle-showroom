import { Component } from '@angular/core';
import { S1 } from '../s1';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-car',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-car.html',
  styleUrl: './update-car.css',
})
export class UpdateCar {

  carId: any = '';
  car: any = null;

  constructor(private s1: S1, private router: Router) {}

  findCar() {
    this.s1.getCarById(this.carId).subscribe(
      res => this.car = res,
      err => alert("Invalid ID")
    );
  }

  updateCar() {
    this.s1.updateCarById(this.carId, this.car).subscribe(
      res => {
        alert("Car Updated Successfully!");
        this.router.navigate(['/cardetails']);
      },
      err => alert("Error updating car")
    );
  }
}
