import { Lead, LeadsResponse, ApiResponse, Consultor } from '@/types/lead';
import axios from 'axios';

const API_BASE_URL = 'https://tributario.falavinhanext.com.br/api/api/v1';

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new ApiError(`HTTP ${response.status}: ${errorText}`, response.status);
  }
  
  const data = await response.json();
  return data;
};

export const consultorsApi = {
  async getAllConsultors(): Promise<Consultor[]> {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/consultor/findAll`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const consultors = response.data || [];
      
      // Transform the API response to match our interface
      return consultors.map((consultor: any) => ({
        id: consultor.id,
        nome: consultor.nome,
        email: consultor.email,
        departamento: consultor.departamento,
        ativo: consultor.ativo,
      }));
    } catch (error) {
      console.error('Error fetching consultors:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to fetch consultors');
    }
  },

  async toggleConsultorStatus(consultorId: string): Promise<ApiResponse<Consultor>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/consultor/changeAtivo/${consultorId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      return await handleResponse<ApiResponse<Consultor>>(response);
    } catch (error) {
      console.error('Error toggling consultor status:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to update consultor status');
    }
  },

  async deleteConsultor(consultorId: string): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/consultor/delete/${consultorId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      return await handleResponse<ApiResponse<void>>(response);
    } catch (error) {
      console.error('Error deleting consultor:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to delete consultor');
    }
  }
};


export const leadsApi = {
  async getAllLeads(): Promise<LeadsResponse> {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/leads/findAll`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const leads = response.data.leads || [];
      
      // Transform the API response to match our interface
      return {
        leads: leads|| [],
        total: leads.length || 0,
        page: 1,
        totalPages: 1
      };
    } catch (error) {
      console.error('Error fetching leads:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to fetch leads');
    }
  },

  async toggleLeadStatus(leadId: string): Promise<ApiResponse<Lead>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/leads/changeAtivo/${leadId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      return await handleResponse<ApiResponse<Lead>>(response);
    } catch (error) {
      console.error('Error toggling lead status:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to update lead status');
    }
  },

  async assignConsultor(leadId: string, consultorId: string): Promise<ApiResponse<Lead>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/leads/${leadId}/assign-consultor`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ consultorId }),
        }
      );
      
      return await handleResponse<ApiResponse<Lead>>(response);
    } catch (error) {
      console.error('Error assigning consultor:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to assign consultor');
    }
  },

  async deleteLead(leadId: string): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/leads/delete/${leadId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      return await handleResponse<ApiResponse<void>>(response);
    } catch (error) {
      console.error('Error deleting lead:', error);
      throw error instanceof ApiError ? error : new ApiError('Failed to delete lead');
    }
  }
};