import { useEffect, useState, type JSX } from 'react'
import { fetchStats, type StatsDTO } from '../services/topicoService'
import { CategoryCard } from '../components/CategoryCard'
import { FaMobileAlt, FaServer, FaCode, FaPencilRuler } from 'react-icons/fa'
import { Link } from "react-router-dom"
import { Menu } from '../components/Menu'

interface CategoryConfig {
  curso: string
  icon: JSX.Element
  tags: string[]
}

const categorias: CategoryConfig[] = [
  { curso: 'Mobile', icon: <FaMobileAlt />, tags: ['Flutter', 'Android', 'iOS'] },
  { curso: 'BackEnd', icon: <FaServer />, tags: ['Java', 'Spring', 'Node.js'] },
  { curso: 'FrontEnd', icon: <FaCode />, tags: ['React', 'Vue', 'Angular'] },
  { curso: 'UX & Design', icon: <FaPencilRuler />, tags: ['Figma', 'Sketch', 'Adobe XD'] },
]

export default function Home() {
  const [stats, setStats] = useState<StatsDTO[]>([])

  useEffect(() => {
    fetchStats().then(setStats).catch(console.error)
  }, [])

  useEffect(() => {
  fetchStats()
    .then((dados) => {
      console.log('Estatísticas:', dados)
      setStats(dados)
    })
    .catch((err) => {
      console.error('Erro ao buscar estatísticas:', err)
    })
}, [])

  // return (
  //   <div className="bg-gray-100 min-h-screen">
  //     <Menu />
  //     <div className="container mx-auto py-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
  //     {categorias.map(cat => {
  //       const data = stats.find(s => s.curso === cat.curso)
  //       const stub = { curso: cat.curso, totalTopicos: 0, topicosUltimaSemana: 0, totalRespostas: 0 }
  //       return (
  //         <CategoryCard
  //           key={cat.curso}
  //           stats={data ?? stub}
  //           icon={cat.icon}
  //           tags={cat.tags}
  //         />
  //       )
  //     })}
  //     </div>
  //   </div>
  // )

  return (
  <div className="bg-gray-100 min-h-screen">
      <Menu />
      {/* <div className="container mx-auto py-8 flex flex-col gap-6 px-4"> */}

      <div className="container mx-auto py-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 px-4">
      {categorias.map(cat => {
        const data = stats.find(s => s.curso === cat.curso)
        const stub = { curso: cat.curso, totalTopicos: 0, topicosUltimaSemana: 0, totalRespostas: 0 }
        return (
        
          <Link 
  key={cat.curso} 
  to={`/topicos?curso=${encodeURIComponent(cat.curso)}`} 
  className="w-full"
>
  <CategoryCard
    stats={data ?? stub}
    icon={cat.icon}
    tags={cat.tags}
  />
</Link>
        )
      })}
    </div>
  </div>
)
}