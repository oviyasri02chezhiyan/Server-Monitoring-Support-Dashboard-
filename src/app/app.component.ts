import { Component } from '@angular/core';
import { Headercomponent } from './header/headercomponent';
import { ServerStatuscomponent } from './dashboard/server-status/server-statuscomponent';
import { Trafficcomponent } from "./dashboard/traffic/trafficcomponent";
import { DashboardItemComponent } from "./dashboard-item/dashboard-item.component";
import { Ticketcomponent } from "./dashboard/ticket/tickets.component";



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Headercomponent, ServerStatuscomponent, Trafficcomponent, DashboardItemComponent, Ticketcomponent],
  templateUrl: './app.component.html',
  
})
export class AppComponent {

  
  
}
