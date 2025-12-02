import { Component } from '@angular/core';
import { S1 } from '../s1';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-get-car-by-id',
  imports: [FormsModule, CommonModule, RouterOutlet, RouterLink, RouterLinkWithHref],
  templateUrl: './get-car-by-id.html',
  styleUrl: './get-car-by-id.css',
})
export class GetCarById {
  carId: any = '';
  car: any = null;
  errorMsg = '';
  

  constructor(private s1: S1) {}

  getCar() {
    this.s1.getCarById(this.carId).subscribe(
      res => {
        if (res) {
          this.car = res;
          this.errorMsg = '';
        } else {
          this.errorMsg = 'Car not found!';
        }
      },
      err => this.errorMsg = 'Invalid ID!'
    );
  }
}
