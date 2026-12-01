import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-joinus',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './joinus.component.html',
  styleUrl: './joinus.component.css',
})
export class JoinusComponent 
{
     name!:string;
     age!:string;
     gender!:string;
     city!:string;
     offeredService!:string;
     phone!:string;

     router = inject(Router);

     onSubmit()
     {
        console.log(
                       {
                        name: this.name,
                        age: this.age,
                        gender: this.gender,
                        city: this.city,
                        serviceOffered: this.offeredService,
                        number: this.phone,
                       }
                   );
            this.router.navigate(["/get-touch"],{replaceUrl:true});       
                    
     }
}
