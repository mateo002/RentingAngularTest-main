import { Component, OnInit } from '@angular/core';
import { UsuariosService, Usuario } from '../services/usuarios.service';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html'
})
export class UsuariosListComponent implements OnInit {
  usuarios: Usuario[] = [];

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.usuariosService.getUsuarios().subscribe(u => this.usuarios = u);
  }

  toggle(u: Usuario) {
    this.usuariosService.toggleEnabled(u.id!, !u.enabled).subscribe(() => this.load());
  }

  edit(u: Usuario) {
    // navigate to edit - simplistic, could open form
    const url = `/usuarios/${u.id}`;
    window.location.href = url;
  }

  delete(u: Usuario) {
    if (!confirm('Eliminar usuario?')) return;
    this.usuariosService.deleteUsuario(u.id!).subscribe(() => this.load());
  }
}