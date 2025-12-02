import { Component } from '@angular/core';
import { S1 } from '../s1';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-bike',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-bike.html',
  styleUrl: './update-bike.css',
})
export class UpdateBike {

  bikeId: any = '';
  bike: any = null;

  constructor(private s1: S1, private router: Router) {}

  findBike() {
    this.s1.getBikeById(this.bikeId).subscribe(
      res => this.bike = res,
      err => alert("Invalid ID")
    );
  }

  updateBike() {
    this.s1.updateBikeById(this.bikeId, this.bike).subscribe(
      res => {
        alert("Bike Updated Successfully!");
        this.router.navigate(['/bikedetails']);
      },
      err => alert("Error updating bike")
    );
  }
}
