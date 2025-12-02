import { Component } from '@angular/core';
import { RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-manual',
  imports: [RouterLink,RouterLinkWithHref,RouterOutlet],
  templateUrl: './manual.html',
  styleUrl: './manual.css',
})
export class Manual {

}
