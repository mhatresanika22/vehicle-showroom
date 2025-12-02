import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'p1',
  standalone: true  
})
export class P1Pipe implements PipeTransform {

 transform(value:number): unknown {
    return value*value;
  }

}
