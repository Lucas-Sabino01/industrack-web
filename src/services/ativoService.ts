import { Ativo } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const ativoService = {
  getAll: async (): Promise<Ativo[]> => {
    try {
      const response = await fetch(`${API_URL}/ativos`, {
        cache: "no-store",
      });
      
      if (!response.ok) throw new Error("Erro ao buscar ativos");
      
      return await response.json();
    } catch (error) {
      console.error("Erro na API:", error);
      return [];
    }
  }
};