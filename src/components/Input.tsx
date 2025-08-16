import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  placeholder?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="mb-4">
      {/* <label className="block mb-1 font-medium">{label}</label> */}
      <label className="block text-2xl mb-2">{label}</label>
      <input
        {...props}
        // className="w-full border border-gray-300 rounded p-2"
        className="w-full border-2 border-black p-3 text-xl font-['Averia_Gruesa_Libre']"
      />
    </div>
  );
};
