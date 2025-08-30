export interface PageWrapper<T> {
  content: T[];
  totalElements: number;
  // … outros campos que vierem
}

export interface TopicoListDTO {
  id: number;
  titulo: string;
  dataCriacao: string;
  respostas: number;
  resolvido: boolean;
  autor: { nome: string };
  curso: { nome: string };
}