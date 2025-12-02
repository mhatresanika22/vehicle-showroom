import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink,RouterOutlet,RouterLinkWithHref,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {


  constructor(private router:Router){}
   

  navigateTologin(){
    this.router.navigate(['login']);
  }
}
