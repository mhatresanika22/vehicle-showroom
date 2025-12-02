import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { S1 } from '../s1';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-car-details',
  imports: [RouterOutlet,RouterLink,RouterLinkWithHref,FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css',
})
export class CarDetails {
   constructor(private s1:S1,private router:Router){}
 
  myCarList:any=[];

getAllCars(){
  this.s1.getAllCars().subscribe((data)=>{
    console.log(data);
    this.myCarList=data;
    alert("Check Console for Data");
  }); }

  
addNewCar() {
  this.router.navigate(['/add-car']);
}
updateCar() {
  this.router.navigate(['/updateCar']);
   
}



}
