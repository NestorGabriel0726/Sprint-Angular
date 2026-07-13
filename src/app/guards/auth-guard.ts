import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Verifica se existe um usuário salvo no localStorage
  const usuarioLogado = localStorage.getItem('user');

  if (usuarioLogado) {
    return true;
  }

  // Se não existir usuário salvo, redireciona para o login
  return router.createUrlTree(['/login']);
};