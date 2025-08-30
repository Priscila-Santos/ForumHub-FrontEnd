import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import TopicCard, { type TopicSummary } from "../components/TopicCard";
import { Menu } from "../components/Menu";

// Cria esse tipo local para descrever o JSON da API
interface TopicoListDTO {
  id: number;
  titulo: string;
  dataCriacao: string;
  respostas: number;
  resolvido: boolean;
  autor: string;
  curso: string;
}

export default function TopicsByCategory() {
  const [searchParams] = useSearchParams();
  const curso = searchParams.get("curso")!;
  const [topicos, setTopicos] = useState<TopicSummary[]>([]);

  useEffect(() => {
    if (!curso) return;

    api
      .get<{ content: TopicoListDTO[] }>(
        `/topicos?curso=${encodeURIComponent(curso)}`
      )
      .then(({ data }) => {
        const summaries = data.content.map<TopicSummary>((t) => ({
          id: t.id,
          title: t.titulo,
          tags: [t.curso],
          responses: t.respostas,
          author: t.autor,
          updatedAt: new Date(t.dataCriacao).toLocaleDateString("pt-BR"),
          solved: t.resolvido,
        }));

        const filtered = summaries.filter((s) => s.tags[0] === curso);
        setTopicos(filtered);
      })
      .catch((err) => console.error("Erro ao buscar tópicos:", err));
  }, [curso]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Menu />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6 text-[#257180]">
          Tópicos da categoria: {curso}
        </h1>

        <div className="flex flex-col gap-6">
          {topicos.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </div>
    </div>
  );
}
