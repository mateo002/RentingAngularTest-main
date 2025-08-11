import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UsuariosService, Usuario } from '../services/usuarios.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-usuario-form',
  templateUrl: './usuario-form.component.html'
})
export class UsuarioFormComponent implements OnInit {
  userId?: number;
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    name: [''],
    role: ['Agent', Validators.required],
    enabled: [true]
  });

  constructor(private fb: FormBuilder, private usuariosService: UsuariosService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      const id = p.get('id');
      if (id) {
        this.userId = +id;
        this.usuariosService.getUsuarioById(this.userId).subscribe(u => this.form.patchValue(u));
      }
    });
  }

  save() {
    if (this.form.invalid) return;
    const data: Usuario = this.form.value as Usuario;
    if (this.userId) {
      this.usuariosService.updateUsuario(this.userId, data).subscribe(() => this.router.navigate(['/usuarios']));
    } else {
      this.usuariosService.createUsuario(data).subscribe(() => this.router.navigate(['/usuarios']));
    }
  }
}