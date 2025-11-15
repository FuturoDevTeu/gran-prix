import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { enviroment } from '../enviroments/enviromentDeveloper';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Estatistica {
  private url = enviroment.api; 

  constructor(private http: HttpClient) {}

  contar_atividade(): Observable<{total: number}> {
    return this.http.get<{ total: number}>(`${this.url}/estatisticas/atividades-mes`);
  }

  listar_epis_conformes(): Observable<{total: number}> {
    return this.http.get<{total: number}>(`${this.url}/estatisticas/conformes`);
  }

  listar_epis_nao_conformes(): Observable<{total: number}> {
    return this.http.get<{total: number}>(`${this.url}/estatisticas/nao-conformes`);
  }

  atividades_pizza(){
    return this.http.get<any>(`${this.url}/estatisticas/atividades-pizza`)
  }
}
