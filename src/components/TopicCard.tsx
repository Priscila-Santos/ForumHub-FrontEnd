import React from 'react';

export interface TopicSummary {
  id: number;
  title: string;
  tags: string[];
  responses: number;
  author: string;
  updatedAt: string;
  solved: boolean;
}

interface TopicCardProps {
  topic: TopicSummary;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 flex justify-between">
      <div className="flex-1">
        <h2 className="text-xl font-semibold mb-2">{topic.title}</h2>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {topic.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 bg-stone-200 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="text-sm text-gray-600">
          <span>Por {topic.author}</span> • 
          <span> Atualizado {topic.updatedAt}</span>
        </div>
      </div>

       {/* Número de respostas com texto */}
        <div className="w-36 h-36 relative left-0 top-0 border-cyan-800 border-[3px]  text-black font-normal font-['Graduate']">
          <div className="w-4 left-[59px] top-[26px] absolute justify-start text-3xl ">{topic.responses}</div>
          <div className="w-32 left-[14px] top-[103px] absolute justify-start text-xl">Respostas</div>
        </div>

        {/* Ícone de resolvido */}
      {/* <div className='w-16 h-16 relative overflow-hidden left-6'>
          {topic.solved 
            ? <FaCheckCircle className="w-14 h-14 left-[5.50px] top-[5.50px] absolute bg-cyan-800" size={20} title="Resolvido" /> 
            : <FaRegSquare className="w-20 h-20 left-[-11px] top-[-11px] absolute bg-white" size={20} title="Não resolvido" />
          }
        </div> */}
    </div>
  );
};

export default TopicCard;