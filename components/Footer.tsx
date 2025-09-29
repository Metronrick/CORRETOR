
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div>
            <Link to="/" className="flex items-center mb-4 space-x-3">
                <img src="https://storage.googleapis.com/assets-site-maxxtech/corretor/logo.png" alt="Rodrigo Massignan Logo" className="h-14 w-auto" />
                <div>
                  <span className="text-white text-xl font-bold block">Rodrigo Massignan</span>
                  <span className="text-gray-300 text-xs block">CORRETOR CRECI - 283186-F</span>
                </div>
            </Link>
            <p className="text-gray-400">
              Transformando sonhos em lares desde 2005. A sua confiança é o nosso maior patrimônio.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/rodrigo.massignan_corretor/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition duration-300"><i className="fab fa-instagram fa-lg"></i></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li><Link to="/imoveis" className="text-gray-400 hover:text-accent transition">Imóveis</Link></li>
              <li><Link to="/anuncie" className="text-gray-400 hover:text-accent transition">Anuncie seu Imóvel</Link></li>
              <li><Link to="/sobre" className="text-gray-400 hover:text-accent transition">Sobre Nós</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-accent transition">Blog</Link></li>
              <li><Link to="/contato" className="text-gray-400 hover:text-accent transition">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-accent"></i>
                <span>Rua José Perroni, 47<br/>Bairro Nelson Wolk - Monte Mor</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone-alt mr-3 text-accent"></i>
                <span>(19) 99104-0138</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-accent"></i>
                <span>contato@corretorrodrigomassignan.com.br</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-3">Receba novidades e oportunidades exclusivas no seu e-mail.</p>
            <form>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Seu e-mail" 
                  className="w-full px-3 py-2 text-gray-800 rounded-l-md focus:outline-none"
                />
                <button type="submit" className="bg-accent hover:bg-orange-600 text-white px-4 py-2 rounded-r-md transition duration-300">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </form>
          </div>

        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Imobiliária Prime. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;