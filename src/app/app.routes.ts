import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth-guard'; 

export const routes: Routes = [
  // Tela que aparece primeiro ao abrir o sistema
  { path: 'login', component: Login },
  
  // Rota da Home protegida pelo AuthGuard
  { path: 'home', component: Home, canActivate: [authGuard] },
  
  // Tela do dashboard, também protegida pelo AuthGuard
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  
  // Se a URL estiver vazia, redireciona para a tela de login
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  
  // Para rotas inexistentes, manda de volta pro login
  { path: '**', redirectTo: '/login' }
];