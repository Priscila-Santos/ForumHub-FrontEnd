import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthSide } from '../components/AuthSide'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { api } from '../services/api'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmaSenha: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.senha !== form.confirmaSenha) {
      alert('As senhas não coincidem')
      return
    }
    try {
      await api.post('/usuario', {
        nome: form.nome,
        email: form.email,
        senha: form.senha,
      })
      alert('Cadastro realizado com sucesso!')
      navigate('/login')
    } catch (err) {
      console.error('Erro ao cadastrar usuário:', err)
      alert('Erro ao cadastrar usuário.')
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-stone-300 font-[Graduate]">
      <div className="w-full md:w-2/5 max-w-md bg-neutral-100 shadow-lg flex flex-col items-center p-6 gap-4 overflow-y-auto">
        <h1 className="text-3xl md:text-4xl mb-4">CADASTRE-SE</h1>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <Input
            label="Nome"
            name="nome"
            type="text"
            placeholder="digite seu nome"
            value={form.nome}
            onChange={handleChange}
            required
          />
          <Input
            label="E-mail"
            name="email"
            type="email"
            placeholder="digite seu email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Senha"
            name="senha"
            type="password"
            autoComplete='new-password'
            placeholder="digite sua senha"
            value={form.senha}
            onChange={handleChange}
            required
          />
          <Input
            label="Confirme a Senha"
            name="confirmaSenha"
            type="password"
            autoComplete='new-password'
            placeholder="confirme sua senha"
            value={form.confirmaSenha}
            onChange={handleChange}
            required
          />
          <Button
            type="submit"
            text="Cadastrar"
            className="bg-[#257180] text-white py-2 text-lg rounded-md hover:opacity-90"
          />
          <Button
            type="button"
            text="Login"
            className="border-2 border-[#257180] py-2 text-lg text-black hover:bg-[#257180] hover:text-white rounded-md"
            onClick={() => navigate('/login')}
          />
        </form>
      </div>
      <AuthSide />
    </div>
  )
}