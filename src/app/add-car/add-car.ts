import { Component } from '@angular/core';
import { S1 } from '../s1';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-car',
  imports: [RouterOutlet,RouterLink,RouterLinkWithHref,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './add-car.html',
  styleUrl: './add-car.css',
})
export class AddCar {
  constructor(private s1: S1, private router: Router) {}
car = {
    color: '',
    model: '',
    price: ''
  };

  

  onSubmit() {
    console.log("inside on submit.................");
    
    this.s1.addCar(this.car).subscribe(
      res => {
        alert("Car Added Successfully!");
        this.router.navigate(['/cardetails']);
      },
      err => alert("Error adding car!")
    );
  }
}
