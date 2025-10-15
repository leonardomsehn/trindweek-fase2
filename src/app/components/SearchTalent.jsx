// components/SearchTalent.js
import React from 'react';
// Importando o ícone de lupa do 'react-icons' (exemplo com Feather Icons)
import { FiSearch } from 'react-icons/fi';

const SearchTalent = () => {
    return (
        // Container principal: Fundo preto, padding e centralização
        <div className="min-h-screen w-full bg-black text-white flex flex-col items-center pt-32 pb-10 relative">


            <h1 className="text-6xl sm:text-7xl font-extrabold mb-16 tracking-tighter text-center">

                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
                    Encontrar talento
                </span>
            </h1>


            <div className="w-11/12 max-w-xl md:max-w-2xl relative rounded-full shadow-xl transition duration-300 hover:shadow-pink-500/50">

                <FiSearch className="absolute right-6 top-1/2 transform -translate-y-1/2 text-2xl text-pink-500 pointer-events-none" />

                <input
                    type="text"
                    placeholder="Busque por uma skill (Ex: React, UX/UI, Node.js)"

                    className="w-full py-5 pl-8 pr-16 text-xl bg-gray-900/50 border border-gray-700/50 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-300 placeholder:text-gray-500"
                />
            </div>

            {/* Call-to-Action ou um guia visual */}
            <div className="mt-16 text-center text-gray-400">
                <p className="text-lg">Comece a encontrar os melhores profissionais para o seu time.</p>
            </div>

            {/* Rodapé da tela: Posicionado fixo no final */}
            {/* Z-10 para garantir que fique acima de qualquer elemento de fundo que possa ser adicionado */}
            <p className="absolute bottom-6 text-base font-medium text-gray-500 z-10">
                TrindWeek – fase 2
            </p>
        </div>
    );
};

export default SearchTalent;