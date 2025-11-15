import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; 

// Importe suas rotas aqui
import { routes } from './app.routes'; 

export const appConfig: ApplicationConfig = {
  providers: [
    // Disponibiliza o HttpClient para toda a aplicação (corrigindo o erro NG0201)
    provideHttpClient(), 
    
    // Configura o roteamento
    provideRouter(routes), 
  ]
};