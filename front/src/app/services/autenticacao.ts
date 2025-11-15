import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UsuarioResponse } from '../types/UsuarioResponse';
import { enviroment } from '../enviroments/enviromentDeveloper';
import { UsuarioType } from '../types/usuarioType';

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoService {
  url = enviroment.api;

  constructor(private httpCliente: HttpClient) {}

  logar(usuarioType: UsuarioType) {
    return this.httpCliente.post<UsuarioResponse>(`${this.url}/auth/logar`, usuarioType);
  }
}
