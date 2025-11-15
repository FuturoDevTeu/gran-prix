import { Injectable } from '@angular/core';
import { enviroment } from '../enviroments/enviromentDeveloper';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Equipe {
  url = enviroment.api

  constructor(private http:HttpClient){}

  cadastrar(nome_funcionarios: string[], atividade: string, imagens: File[]){
    const formData = new FormData();
    formData.append("nome_funcionarios", JSON.stringify(nome_funcionarios))
    formData.append("atividade", atividade)
    imagens.forEach(img =>{
      formData.append("imagens", img)

    });
    return this.http.post(`${this.url}/equipe/cadastrar`, formData)
  }
}
