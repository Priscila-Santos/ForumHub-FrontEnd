import React from "react";

export const AuthSide: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col justify-center items-center p-4">
      <img
        src="src/assets/logo.png"
        alt="ForumHub"
        className="w-64 md:w-80 h-auto mb-6"
      />
      <h2 className="text-3xl md:text-5xl text-center">Vamos Interagir!</h2>
    </div>
  );
};