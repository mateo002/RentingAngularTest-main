import { Component, Input, OnInit } from '@angular/core';
import { TicketsService } from '../services/tickets.service';

@Component({
  selector: 'app-ticket-history',
  templateUrl: './ticket-history.component.html'
})
export class TicketHistoryComponent implements OnInit {
  @Input() ticketId?: number;
  history: any[] = [];

  constructor(private ticketsService: TicketsService) {}

  ngOnInit(): void {
    if (this.ticketId) this.load();
  }

  load() {
    // expecting backend endpoint: /tickets/{id}/history
    this.ticketsService.getHistory(this.ticketId!).subscribe(h => this.history = h);
  }
}