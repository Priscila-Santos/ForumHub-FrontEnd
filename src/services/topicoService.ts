import { api } from './api';

export interface StatsDTO {
  curso: string;
  totalTopicos: number;
  topicosUltimaSemana: number;
  totalRespostas: number;
}

export function fetchStats() { 
  return api.get<StatsDTO[]>('/topicos/stats')
    .then(res => res.data)
}
