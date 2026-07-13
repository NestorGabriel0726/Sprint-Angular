import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../services/vehicle';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  nome: string = '';
  senha: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private vehicleService: VehicleService, private router: Router) { }

  onSubmit() {
    // Validação básica antes de enviar
    console.log('onSubmit chamado');

    if (!this.nome || !this.senha) {
      this.errorMessage = 'Por favor, preencha todos os campos.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const dadosLogin = {
      nome: this.nome,
      senha: this.senha
    };

    // Dispara a requisição POST para a API através do seu serviço
    this.vehicleService.login(dadosLogin).subscribe({
      next: (response) => {
        this.loading = false;
        // Salva os dados do usuário (id, nome, email) que a API retorna no localStorage
        localStorage.setItem('user', JSON.stringify(response));
        // Redireciona para a tela do Dashboard
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.loading = false;
        // Captura a mensagem de erro exata que a sua API enviou (ex: "O nome de usuário ou senha está incorreto...")
        if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = 'Falha na comunicação com o servidor!';
        }
      }
    });
  }
}