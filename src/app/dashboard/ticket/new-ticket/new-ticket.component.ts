import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, output, ViewChild, viewChild } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { ControlComponent } from "../../../shared/control/control.component";
import {FormsModule} from '@angular/forms';
import { EventDispatcher } from '@angular/core/primitives/event-dispatch';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent,FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements OnInit,AfterViewInit {
  
  @ViewChild('form') private form?:ElementRef<HTMLFormElement>;
  //private form=viewChild.required<ElementRef<HTMLFormElement>>('form');
  //@output() add=new EventEmitter<{title:string,text:string}>();
  enteredTitle='';
  enteredText='';
  add=output<{title:string,text:string}>();

  ngOnInit(){
    console.log("OnInit");
    console.log(this.form?.nativeElement);
  }

  ngAfterViewInit() {
    console.log("AFTER VIEW INIT");
    console.log(this.form?.nativeElement);
  }

  OnSubmit(){
    this.add.emit({title:this.enteredTitle,text:this.enteredText});
    //this.form?.nativeElement.reset();
    this.enteredTitle='';
    this.enteredTitle='';
  }

}
