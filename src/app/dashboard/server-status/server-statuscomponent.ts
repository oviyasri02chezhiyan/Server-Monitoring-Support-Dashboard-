import { Component,DestroyRef,effect,inject,OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone:true,
  imports:[],
  templateUrl: './server-statuscomponent.html',
  styleUrl: './server-statuscomponent.css',
})
export class ServerStatuscomponent implements OnInit{
  currentStatus=signal <'online' | 'offline' | 'unknown'> ('online');
  private destroyRef=inject(DestroyRef);
  
  constructor(){
    effect(()=>{
      console.log(this.currentStatus);
    });
  }

  ngOnInit(){
    const interval =setInterval(()=>{
      const rnd=Math.random();
      if(rnd<0.5){
        this.currentStatus.set('online');
      }else if(rnd<0.9){
        this.currentStatus.set('offline');
      }else{
        this.currentStatus.set('unknown');
      }
    },5000);

    this.destroyRef.onDestroy(()=>{
      clearInterval(interval);
    });
  }
  ngAfterViewInit(){
    console.log('AFTER VIEW INIT');
  }
  
}
