export interface Lead {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  faturamento: number;
  segmento: string;
  empresa: string;
  ativo: boolean;
  kanban: number;
  id_consultor?: string;
  consultor?: {
    id: string;
    nome: string;
    email: string;
    departamento?: string;
  }[];
  consultorDepartamento?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadsResponse {
  leads: Lead[];
  total: number;
  page: number;
  totalPages: number;
}

export interface Consultor {
  id: string;
  nome: string;
  email: string;
  departamento: string;
  ativo: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}