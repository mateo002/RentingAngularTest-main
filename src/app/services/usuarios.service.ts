import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

export interface Usuario {
  id?: number;
  email: string;
  name?: string;
  role?: string;
  enabled?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private base = `${environment.apiBaseUrl}/users`;

  constructor(private http: HttpClient) { }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.base);
  }

  getUsuarioById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.base}/${id}`);
  }

  createUsuario(u: Usuario) {
    return this.http.post<Usuario>(this.base, u);
  }

  updateUsuario(id: number, u: Usuario) {
    return this.http.put<Usuario>(`${this.base}/${id}`, u);
  }

  toggleEnabled(id: number, enabled: boolean) {
    return this.http.patch(`${this.base}/${id}/enabled`, { enabled });
  }

  deleteUsuario(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}