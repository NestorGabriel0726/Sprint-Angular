import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // Isso deixa o serviço ativo para ser usado em qualquer tela do sistema
})
export class VehicleService {
  
  
  private apiUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) { } // Ativa o HttpClient para fazer os pedidos na web

  // Faz o pedido de login enviando { nome, senha } para a rota e login
  login(credentials: { nome: string; senha: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Função para buscar a lista de todos os veículos cadastrados na rota correta (/vehicles)
  getVehicles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/vehicles`); 
  }
}