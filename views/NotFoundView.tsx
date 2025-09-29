
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundView: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 bg-white">
      <div className="mb-4">
        <i className="fas fa-exclamation-triangle text-accent text-6xl"></i>
      </div>
      <h1 className="text-5xl font-extrabold text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">Página não encontrada</h2>
      <p className="text-gray-600 max-w-md mb-8">
        Desculpe, a página que você está procurando não existe ou foi movida.
      </p>
      <Link
        to="/"
        className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
      >
        Voltar para a Home
      </Link>
    </div>
  );
};

export default NotFoundView;
