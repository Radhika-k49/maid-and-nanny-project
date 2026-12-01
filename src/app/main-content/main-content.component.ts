import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router} from '@angular/router';

@Component({
  selector: 'app-main-content',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './main-content.component.html',
  styleUrl: './main-content.component.css',
})
export class MainContentComponent 
{
    name!:string;
    city!:string;
    requiredService!:string;
    timing!:string;
    phone!:string;

    router = inject(Router);

    onSubmit()
    {
      console.log(
                   {
                      name: this.name,
                      city: this.city,
                      serviceRequired: this.requiredService,
                      timing: this.timing,
                      number: this.phone, 
                   }
                 );

           this.router.navigate(["/get-touch"],{replaceUrl:true});      
    }
    
}
