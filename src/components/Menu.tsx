import React from "react";

export const Menu: React.FC = () => {
  return (
    <div className="w-full h-30 relative bg-slate-950 flex items-center justify-between px-10">
      {/* Logo */}
      <img
        src="./src/assets/logo.png"
        alt="ForumHub Logo"
        className="w-30 h-20"
      />

      {/* Ações do usuário */}
      <div className="flex gap-12 text-white text-lg font-normal font-['Averia_Gruesa_Libre']">
        <span className="cursor-pointer hover:underline">Usuário</span>
        <span className="cursor-pointer hover:underline">Editar Perfil</span>
      </div>
    </div>
  );
};