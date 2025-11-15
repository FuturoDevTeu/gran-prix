import { Injectable } from '@angular/core';
import { enviroment } from '../enviroments/enviromentDeveloper';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AtividadeResponse } from '../types/AtividadeResponse';

@Injectable({
  providedIn: 'root',
})
export class AtividadeService {

  url = enviroment.api

  constructor(private http:HttpClient){}

  pegarAtividades(): Observable<AtividadeResponse[]>{
    return this.http.get<AtividadeResponse[]>(`${this.url}/atividade/listar`)
  }

  
}
