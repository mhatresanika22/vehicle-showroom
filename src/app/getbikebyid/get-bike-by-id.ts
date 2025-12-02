import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { S1 } from '../s1';

@Component({
  selector: 'app-get-bike-by-id',
  imports: [FormsModule, CommonModule, RouterOutlet, RouterLink, RouterLinkWithHref],
  templateUrl: './get-bike-by-id.html',
  styleUrl: './get-bike-by-id.css',
})
export class GetBikeById {

  bikeId: any = '';
  bike: any = null;
  errorMsg = '';

  constructor(private s1: S1) {}

  getBike() {
    this.s1.getBikeById(this.bikeId).subscribe(
      res => {
        if (res) {
          this.bike = res;
          this.errorMsg = '';
        } else {
          this.errorMsg = 'Bike not found!';
        }
      },
      err => this.errorMsg = 'Invalid ID!'
    );
  }
}
