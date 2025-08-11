import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

export interface Ticket {
  id?: number;
  title: string;
  description: string;
  status: string;
  assignedTo?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TicketsService {
  private base = `${environment.apiBaseUrl}/tickets`;

  constructor(private http: HttpClient) { }

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.base);
  }

  getTicketById(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.base}/${id}`);
  }

  createTicket(ticket: Ticket) {
    return this.http.post<Ticket>(this.base, ticket);
  }

  updateTicket(id: number, ticket: Ticket) {
    return this.http.put<Ticket>(`${this.base}/${id}`, ticket);
  }

  deleteTicket(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  getHistory(id: number) {
    return this.http.get<any[]>(`${this.base}/${id}/history`);
  }
}