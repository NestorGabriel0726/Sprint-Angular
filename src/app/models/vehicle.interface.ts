export interface Vehicle {
  id: number;
  vehicle: string;        // Mapeia o nome do modelo do veículo
  volumetotal: number;    // Total de vendas
  connected: number;      // Veículos conectados
  softwareUpdates: number;
  img: string;            // URL da imagem
}


export interface VehiclesResponse {
  vehicles: Vehicle[];
}

export interface VehicleData {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: 'on' | 'off';
  lat: number;
  long: number;
  vehicleCode?: string;
  model?: string;
}