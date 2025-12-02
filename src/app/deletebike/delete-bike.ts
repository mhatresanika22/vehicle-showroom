import { Component } from '@angular/core';
import { S1 } from '../s1';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-delete-bike',
  imports: [CommonModule, FormsModule, RouterLinkWithHref, RouterLink],
  templateUrl: './delete-bike.html',
  styleUrl: './delete-bike.css'
})
export class DeleteBike {

  bikeId: any = '';

  constructor(private s1: S1, private router: Router) {}

  deleteBike() {
    this.s1.deleteBike(this.bikeId).subscribe(
      res => {
        alert("Bike Deleted Successfully!");
        this.router.navigate(['/bikedetails']);   // redirect to bike list page
      },
      err => alert("Invalid ID")
    );
  }
}
