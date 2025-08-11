import { Component, OnInit, ViewChild } from '@angular/core';
import { TicketsService, Ticket } from '../services/tickets.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tickets-list',
  templateUrl: './tickets-list.component.html',
  styleUrls: ['./tickets-list.component.css']
})
export class TicketsListComponent implements OnInit {
  displayedColumns: string[] = ['id','title','status','assignedTo','actions'];
  dataSource = new MatTableDataSource<Ticket>([]);
  filterStatus = '';
  searchText = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private ticketsService: TicketsService, private router: Router, public auth: AuthService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.ticketsService.getTickets().subscribe(t => {
      // if agent, show only assigned tickets
      const role = this.auth.getRole();
      const email = localStorage.getItem('email') || '';
      if (role === 'Agent' || role === 'agente') {
        this.dataSource.data = t.filter(ticket => ticket.assignedTo === email);
      } else {
        this.dataSource.data = t;
      }
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilters() {
    let data = this.dataSource.data;
    if (this.filterStatus) {
      data = data.filter(d => d.status === this.filterStatus);
    }
    if (this.searchText) {
      const txt = this.searchText.toLowerCase();
      data = data.filter(d => d.title.toLowerCase().includes(txt) || d.description.toLowerCase().includes(txt));
    }
    this.dataSource.data = data;
  }

  clearFilters() {
    this.filterStatus = '';
    this.searchText = '';
    this.load();
  }

  edit(id?: number) {
    this.router.navigate(['/tickets', id]);
  }

  delete(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar ticket?')) return;
    this.ticketsService.deleteTicket(id).subscribe(() => this.load());
  }

  newTicket() {
    this.router.navigate(['/tickets','nuevo']);
  }

  colorFor(status: string) {
    switch(status) {
      case 'Open': return 'warn';
      case 'InProgress': return 'accent';
      case 'Closed': return 'primary';
      default: return '';
    }
  }
}