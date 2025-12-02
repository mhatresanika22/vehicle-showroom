import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { S1 } from '../s1';
import { BikeService } from '../bikeservice';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search  {


//   query: string = '';
//   results: any[] = [];

//   constructor(
//     private route: ActivatedRoute,
//     private S1: S1,
//     private bikeservice: BikeService
//   ) {}

//   ngOnInit() {
//     this.route.queryParams.subscribe((params) => {
//       this.query = params['q'];
//       this.searchItems();
//     });
//   }
// searchItems() {
//   this.results = [];

//   // Cars
//   // this.S1.getAllCars().subscribe((s1: any[]) => {
//   //   let filteredCars = s1.filter((c: any) =>
//   //     c.model.toLowerCase().includes(this.query.toLowerCase())
//   //   );
//   //   this.results.push(...filteredCars);
//   // });

//   // // Bikes
//   // this.bikeservice.getAllBikes().subscribe((bikes: any[]) => {
//   //   let filteredBikes = bikes.filter((b: any) =>
//   //     b.model.toLowerCase().includes(this.query.toLowerCase())
//   //   );
//   //   this.results.push(...filteredBikes);
//   // });
// }
 }
