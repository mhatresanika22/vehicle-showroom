import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { S1 } from '../s1';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bike-details',
  imports: [RouterOutlet, RouterLink, RouterLinkWithHref, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './bike-details.html',
  styleUrl: './bike-details.css',
})
export class BikeDetails {

  constructor(private s1: S1, private router: Router) {}

  myBikeList: any = [];

  getAllBikes() {
    this.s1.getAllBikes().subscribe((data) => {
      console.log(data);
      this.myBikeList = data;
      alert("Check Console for Bike Data");
    });
  }

  addNewBike() {
    this.router.navigate(['/addnewbike']);
  }

  updateBike() {
    this.router.navigate(['/updateBike']);
  }

  deleteBike() {
    this.router.navigate(['/deleteBike']);
  }

  getBikeById() {
    this.router.navigate(['/getBikeById']);
  }

}
