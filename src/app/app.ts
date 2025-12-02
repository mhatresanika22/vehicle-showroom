import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { HttpClientModule } from '@angular/common/http';   // <-- added

import { Home } from './home/home';
import { Manual } from './manual/manual';
import { Automatic } from './automatic/automatic';
import { Login } from './login/login';
import { Register } from './register/register';
import { Test } from './test/test';
import { CarDetails } from './cardetails/car-details';
import { AddCar } from './add-car/add-car';
import { UpdateCar } from './updatecar/update-car';
import { GetCarById } from './getcarbyid/get-car-by-id';
import { DeleteCar } from './deletecar/delete-car';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { Bikes } from './bikes/bikes';
import { Cars } from './cars/cars';
import { Scooters } from './scooters/scooters';
import { Sports } from './sports/sports';
import { Search } from './search/search';
import { BikeDetails } from './bikedetails/bike-details';
import { UpdateBike } from './updatebike/update-bike';

import { GetBikeById } from './getbikebyid/get-bike-by-id';
import { DeleteBike } from './deletebike/delete-bike';
import { AddNewBike } from './addnewbike/add-new-bike';
import { TestRideComponent } from './testride/test-ride';
import { Confirmation } from './confirmation/confirmation';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    Home,
    Manual,
    Automatic,
    Login,
    Register,
    Test,
    HttpClientModule,           // <-- added here (NO other change)
    CarDetails,
    AddCar,
    UpdateCar,
    GetCarById,
    DeleteCar,
    AboutUs,
    ContactUs,
    Bikes,
    Cars,
    Scooters,
    Sports,
    Search,
    BikeDetails,
    UpdateBike,
  
    GetBikeById,
    DeleteBike,
    AddNewBike,
    TestRideComponent,
    Confirmation
    
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cargallery');
}
