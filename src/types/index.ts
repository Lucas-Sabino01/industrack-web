export type StatusAtivo = 'OPERACIONAL' | 'PARADO' | 'EM_MANUTENCAO' | 'COM_ALERTA';

export interface Ativo {
  id: number;
  nome: string;
  descricao: string;
  localizacao: string;
  status: StatusAtivo;
}

export interface DashboardStats {
  total: number;
  operacional: number;
  parado: number;
  atencao: number;
  healthScore: number;
}