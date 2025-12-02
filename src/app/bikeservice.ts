import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BikeService {
  searchVehicle(searchText: string) {
    throw new Error('Method not implemented.');
  }

  private baseUrl = "http://localhost:8080/bike";

  constructor(private http: HttpClient) {}

  // GET all bikes
  getAllBikes() {
    return this.http.get(this.baseUrl);
  }

  // ADD bike
  addBike(bike: any): Observable<any> {
    return this.http.post(this.baseUrl + "/addBike", bike);
  }

  // GET bike by ID
  getBikeById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + "/" + id);
  }

  // UPDATE bike by ID
  updateBikeById(id: any, bike: any): Observable<any> {
    return this.http.put(this.baseUrl + "/" + id, bike);
  }

  // DELETE bike
  deleteBike(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + "/" + id);
  }
}
