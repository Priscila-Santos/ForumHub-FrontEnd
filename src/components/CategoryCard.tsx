import React, { type JSX } from "react";
import type { StatsDTO } from "../services/topicoService";

interface CategoryCardProps {
  stats: StatsDTO;
  tags: string[];
  icon: JSX.Element;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ stats, tags, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="text-3xl text-[#257180]">{icon}</div>
        <h3 className="text-2xl font-semibold">{stats.curso.toUpperCase()}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span
            key={tag}
            className="px-3 py-1 bg-stone-200 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-3 text-center gap-4 mt-4">
        <div>
          <div className="text-xl font-bold">{stats.totalTopicos}</div>
          <div className="text-xs uppercase">Tópicos</div>
        </div>
        <div>
          <div className="text-xl font-bold">{stats.topicosUltimaSemana}</div>
          <div className="text-xs uppercase">Última Semana</div>
        </div>
        <div>
          <div className="text-xl font-bold">{stats.totalRespostas}</div>
          <div className="text-xs uppercase">Respostas</div>
        </div>
      </div>
    </div>
  );
};