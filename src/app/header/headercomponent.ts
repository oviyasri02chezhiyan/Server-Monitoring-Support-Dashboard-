import { Component } from '@angular/core';
import { ButtonComponent } from "../shared/button/button.component";


@Component({
  selector: 'app-header',
  standalone:true,
  imports: [ButtonComponent],
  templateUrl: './headercomponent.html',
  styleUrl: './headercomponent.css',
})
export class Headercomponent {

}
