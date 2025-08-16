import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmaSenha: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.senha !== form.confirmaSenha) {
      alert("As senhas não coincidem");
      return;
    }
    try {
      await axios.post("http://localhost:8081/usuario", {
        nome: form.nome,
        email: form.email,
        senha: form.senha,
      });
      alert("Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (err) {
      alert("Erro ao cadastrar usuário.");
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-stone-300 font-[Graduate]">
      {/* Lado esquerdo */}
      <div className="w-[40%] bg-neutral-100 shadow-lg flex flex-col items-center p-12">
        <h1 className="text-4xl mb-12">CADASTRE-SE</h1>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">

          {/* Nome */}
          <Input label="Nome" name="nome" type="text" placeholder="digite seu nome" value={form.nome} onChange={handleChange} required />
          
          {/* E-mail */}
          <Input label="E-mail" name="email" type="email" placeholder="digite seu email" value={form.email} onChange={handleChange} required />

          {/* Senha */}
          <Input label="Senha" name="senha" type="password" placeholder="digite sua senha" value={form.senha} onChange={handleChange} required />

          {/* Confirma Senha */}
          <Input label="Confirme a Senha" name="confirmaSenha" type="password" placeholder="confirme sua senha" value={form.confirmaSenha} onChange={handleChange} required />

          {/* Botões */}
          <Button className="bg-[#257180] text-white py-3 text-2xl rounded-md hover:opacity-90" text="Cadastrar" type="submit" />

          <Button className="border-2 border-[#257180] py-3 text-2xl text-black hover:bg-[#257180] hover:text-white rounded-md" text="Login" type="submit" />
        </form>
      </div>

      {/* Lado direito */}
      <div className="flex-1 flex flex-col justify-center items-center">
        <img
          src="src\assets\logo.png"
          alt="ForumHub"
          className="w-[400px] h-auto mb-12"
        />
        <h2 className="text-5xl">Vamos Interagir!</h2>
      </div>
    </div>
  );
}
