import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AutenticacaoService } from '../../services/autenticacao';
import { UsuarioResponse } from '../../types/UsuarioResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { UsuarioType } from '../../types/usuarioType';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  usuario: UsuarioType = { login: '', senha: '' };

  constructor(
    private authService: AutenticacaoService,
    private router: Router
  ) {}

  onLogin(): void {
    this.authService.logar(this.usuario).subscribe({
      next: (res: UsuarioResponse) => {
        console.log('Logado com sucesso:', res);
        this.router.navigate(['/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        console.error('Erro no login:', err);
        alert('Erro ao Logar');
      }
    });
  }
}
