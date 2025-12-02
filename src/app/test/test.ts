import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { P1Pipe } from '../p1-pipe';
import { Router } from '@angular/router';
import { S1 } from '../s1';
@Component({
  selector: 'app-test',
  imports: [FormsModule,ReactiveFormsModule,CommonModule,P1Pipe],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test {

 constructor(private s1:S1,private router:Router){}
 
  myCarList:any=[];

getAllCars(){
  this.s1.getAllCars().subscribe((data)=>{
    console.log(data);
    this.myCarList=data;
    alert("Check Console for Data");
  }); }

  // addCar(){
  //   this.s1.addCar().subscribe((data)=>{
  //     console.log(data);
  //     this.myCarList=data;
  //     alert("Check Console for Data");
  //   }); 
  //   alert("added car.......")
    
  // }
}

