import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class S1 {

  private carUrl = "http://localhost:8080/car";
  private bikeUrl = "http://localhost:8080/bike";

  constructor(private http: HttpClient) { }

  // ------------------ CAR OPERATIONS ------------------

  getAllCars() {
    return this.http.get(this.carUrl);
  }

  addCar(car: any): Observable<any> {
    return this.http.post(this.carUrl + "/addCar", car);
  }

  getCarById(id: any): Observable<any> {
    return this.http.get(this.carUrl + "/" + id);
  }

  updateCarById(id: any, car: any): Observable<any> {
    return this.http.put(this.carUrl + "/" + id, car);
  }

  deleteCar(id: any): Observable<any> {
    return this.http.delete(this.carUrl + "/" + id);
  }



  // ------------------ BIKE OPERATIONS (same as car) ------------------

  getAllBikes() {
    return this.http.get(this.bikeUrl);
  }

  addNewBike(bike: any): Observable<any> {
    return this.http.post(this.bikeUrl + "/addNewBike", bike);
  }

  getBikeById(id: any): Observable<any> {
    return this.http.get(this.bikeUrl + "/" + id);
  }

  updateBikeById(id: any, bike: any): Observable<any> {
    return this.http.put(this.bikeUrl + "/" + id, bike);
  }

  deleteBike(id: any): Observable<any> {
    return this.http.delete(this.bikeUrl + "/" + id);
  }
  

  bookTestRide(ride: any) {
  return this.http.post("http://localhost:8080/testride/book", ride);
}

}
