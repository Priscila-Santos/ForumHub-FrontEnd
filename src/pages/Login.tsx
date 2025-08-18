import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthSide } from '../components/AuthSide'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { api } from '../services/api'

export const Login = () => {
  const [form, setForm] = useState({ email: '', senha: '' })
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { data } = await api.post<{ token: string }>('/login',
         {
        email: form.email,
        senha: form.senha,
      })
      localStorage.setItem('jwt', data.token)
      navigate('/home')
    } catch (err) {
      console.error('Erro no login:', err)
      alert('Credenciais inválidas')
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-stone-300 font-[Graduate]">
      <div className="w-full md:w-2/5 max-w-md bg-neutral-100 shadow-lg flex flex-col items-center p-6 gap-4 overflow-y-auto">
        <h1 className="text-3xl md:text-4xl mb-4">FAÇA LOGIN</h1>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <Input
            label="E-mail"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="digite seu email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Senha"
            name="senha"
            type="password"
            autoComplete='current-password '
            placeholder="digite sua senha"
            value={form.senha}
            onChange={handleChange}
            required
          />
          <Button
            type="submit"
            text="Entrar"
            className="w-full bg-[#257180] text-white py-3 text-2xl rounded-md hover:opacity-90"
          />
          <Button
            type="button"
            text="Cadastrar"
            className="w-full mt-4 border-2 border-[#257180] py-3 text-2xl text-black hover:bg-[#257180] hover:text-white rounded-md"
            onClick={() => navigate('/register')}
          />
        </form>
      </div>
      <AuthSide />
    </div>
  )
}