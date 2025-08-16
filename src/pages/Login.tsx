import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [form, setForm] = useState({ email: "", senha: "" });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login realizado!");
      navigate("/");
    } catch {
      alert("Credenciais inválidas!");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {/* <Input label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} required />
        <Input label="Senha" name="senha" type="password" value={form.senha} onChange={handleChange} required /> */}
          
          {/* E-mail */}
        <Input label="E-mail" name="email" type="email" placeholder="digite seu email" value={form.email} onChange={handleChange} required />

        {/* Senha */}
          <Input label="Senha" name="senha" type="password" placeholder="digite sua senha" value={form.senha} onChange={handleChange} required />
        <Button  className="bg-[#257180] text-white py-3 text-2xl rounded-md hover:opacity-90" text="Entrar" type="submit" />
      </form>
    </div>
  );
};
