import axios from 'axios';
import { Loja } from '../@types/loja';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
});

type LojaInput = Omit<Loja, 'id'>;

export const LojaServices = {
  getLojas: (): Promise<Loja[]> =>
    api.get<Loja[]>('/lojas').then((r) => r.data),

  cadastrarLoja: (dados: LojaInput): Promise<void> =>
    api.post('/lojas', dados),

  editarLoja: (id: string, dados: Partial<LojaInput>): Promise<void> =>
    api.put(`/lojas/${id}`, dados),

  deletarLoja: (id: string): Promise<void> =>
    api.delete(`/lojas/${id}`),
};
