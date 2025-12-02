import { Component } from '@angular/core';
import { S1 } from '../s1';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-new-bike',
   imports: [RouterOutlet,RouterLink,RouterLinkWithHref,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './add-new-bike.html',
  styleUrl: './add-new-bike.css',
})
export class AddNewBike {
constructor(private s1: S1, private router: Router) {}

  bike = {
    color: '',
    model: '',
    price: ''
  };

  onSubmit() {
    console.log("inside on submit for bike.................");

    this.s1.addNewBike(this.bike).subscribe(
      res => {
        alert("Bike Added Successfully!");
        this.router.navigate(['/bikedetails']);
      },
      err => alert("Error adding bike!")
    );
  }
}
