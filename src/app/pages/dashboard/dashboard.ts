import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { Vehicle, VehicleData, VehiclesResponse } from '../../models/vehicle.interface';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly VEHICLE_API = 'http://localhost:3000/vehicles';
  private readonly VEHICLE_DATA_API = 'http://localhost:3000/vehicleData';

  vehicles: Vehicle[] = [];
  filteredVehicleData: VehicleData[] = [];

  selectedModel: string = '';
  searchVehicleCode: string = ''; 
  selectedVehicleInfo?: Vehicle;
  menuAberto = false;

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Carrega os dados dos carros capturando a propriedade .vehicles do JSON
    this.http.get<VehiclesResponse>(this.VEHICLE_API).subscribe({
      next: (response) => {
        this.vehicles = response?.vehicles || [];
        
        this.selectedModel = ''; 
        this.selectedVehicleInfo = undefined;
      },
      error: (err) => console.error('Erro ao carregar veículos:', err)
    });

    // Faz a busca inicial da telemetria com o VIN padrão
    this.executarBuscaPorCodigo();
  }

  onModelChange(): void {
    this.selectedVehicleInfo = this.vehicles.find(v => v.vehicle === this.selectedModel);
  }

  // Acionado pelo botão de busca ou pela tecla enter 
  executarBuscaPorCodigo(): void {
    const codigoVin = this.searchVehicleCode.trim();
    if (!codigoVin) {
      this.filteredVehicleData = [];
      return;
    }

    
    let params = new HttpParams().set('vin', codigoVin);

    this.http.get<any>(this.VEHICLE_DATA_API, { params }).subscribe({
      next: (data) => {
        if (data) {
          const telemetriaFormatada: VehicleData = {
            ...data,
            vehicleCode: codigoVin,
            // Procura o nome do modelo baseado no VIN informado para preencher a coluna "Modelo"
            model: codigoVin.includes('22454') ? 'Mustang' : codigoVin.includes('22854') ? 'Ranger' : 'Veículo Ford'
          };
          
          this.filteredVehicleData = [telemetriaFormatada];
        } else {
          this.filteredVehicleData = [];
        }
      },
      error: (err) => {
        console.error('Erro ao buscar telemetria:', err);
        this.filteredVehicleData = [];
      }
    });
  }

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}