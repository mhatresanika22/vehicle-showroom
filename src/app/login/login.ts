import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { UserService } from '../userservice';



@Component({
  selector: 'app-login',
  imports: [RouterOutlet,RouterLink,RouterLinkWithHref],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  // constructor(private router:Router){}
  // getvalues(userid:String,password:String){
  //     debugger;
  //   if(userid=='abcd' && password=='1234'){
  //     this.router.navigate(['home'])
      
  //   }
  //   else{
  //     alert("Wrong Credentials!!!");

  //   }
  // }

  constructor(private router: Router, private userService: UserService) {}

  getvalues(username: string, password: string) {
    this.userService.login(username, password).subscribe(
      res => {
        if (res != null) {
          alert("Login Successful!");
          this.router.navigate(['/home']);
        } else {
          alert("Invalid Credentials");
        }
      },
      () => alert("Server Error!")
    );
  }
  
}



