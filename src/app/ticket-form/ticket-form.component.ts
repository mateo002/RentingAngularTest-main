import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TicketsService, Ticket } from '../services/tickets.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ticket-form',
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css']
})
export class TicketFormComponent implements OnInit {
  ticketId?: number;
  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    status: ['Open', Validators.required],
    assignedTo: ['']
  });

  constructor(private fb: FormBuilder, private ticketsService: TicketsService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && id !== 'nuevo') {
        this.ticketId = +id;
        this.ticketsService.getTicketById(this.ticketId).subscribe(t => this.form.patchValue(t));
      }
    });
  }

  save() {
    if (this.form.invalid) return;
    const data: Ticket = this.form.value as Ticket;
    if (this.ticketId) {
      this.ticketsService.updateTicket(this.ticketId, data).subscribe(() => this.router.navigate(['/tickets']));
    } else {
      this.ticketsService.createTicket(data).subscribe(() => this.router.navigate(['/tickets']));
    }
  }
}