import { Routes } from '@angular/router';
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
import { ContactUs } from './contact-us/contact-us';
import { AboutUs } from './about-us/about-us';
import { Cars } from './cars/cars';
import { Bikes } from './bikes/bikes';
import { Scooters } from './scooters/scooters';
import { Sports } from './sports/sports';
import { Search } from './search/search';
import { BikeDetails } from './bikedetails/bike-details';
import { GetBikeById } from './getbikebyid/get-bike-by-id';
import { UpdateBike } from './updatebike/update-bike';
import { DeleteBike } from './deletebike/delete-bike';
import { AddNewBike } from './addnewbike/add-new-bike';
import { TestRideComponent } from './testride/test-ride';
import { Confirmation } from './confirmation/confirmation';





export const routes: Routes = [
    { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
    {path:'register',component:Register},
   
    {path:'manual',component: Manual},
    {path:'automatic',component:Automatic},
    {path:'test',component:Test},
    {path:'cardetails',component:CarDetails},
    { path: 'add-car', component: AddCar },
    {path:'updatecar',component:UpdateCar},
    {path:'getcarbyid',component:GetCarById},
    {path:'deletecar',component:DeleteCar},
    {path:'contactus',component:ContactUs},
    {path:'aboutus',component:AboutUs},
    {path:'cars',component:Cars},
    {path:'bikes',component:Bikes},
    {path:'scooters',component:Scooters},
    {path:'sports',component:Sports},
    { path: 'search', component: Search },
     { path: 'bikedetails', component: BikeDetails },
  { path: 'getbikebyid', component: GetBikeById },
  { path: 'updatebike', component: UpdateBike },
  { path: 'deletebike', component: DeleteBike },
  { path: 'addnewbike', component: AddNewBike },
  {path:'testride', component:TestRideComponent},
  { path: 'confirmation', component: Confirmation },


   

];
