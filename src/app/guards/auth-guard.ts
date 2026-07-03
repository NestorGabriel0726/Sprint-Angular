import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Verifica se o usuário salvou o token de "logado" no navegador
  const usuarioLogado = localStorage.getItem('token');

  if (usuarioLogado) {
    return true; // Se achou o token, deixa entrar na rota (ex: dashboard)
  } else {
    router.navigate(['/login']); // Se não achou, barra o acesso e joga pro login
    return false;
  }
};