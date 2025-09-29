
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Imóveis', path: '/imoveis' },
    { name: 'Anuncie', path: '/anuncie' },
    { name: 'Sobre Nós', path: '/sobre' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contato', path: '/contato' },
  ];

  const linkClasses = "text-white hover:text-accent transition duration-300";
  const activeLinkClasses = "text-accent font-semibold";

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="flex items-center space-x-3">
               <img src="https://storage.googleapis.com/assets-site-maxxtech/corretor/logo.png" alt="Rodrigo Massignan Logo" className="h-14 w-auto" />
               <div>
                  <span className="text-white text-xl font-bold block">Rodrigo Massignan</span>
                  <span className="text-gray-300 text-xs block">CORRETOR CRECI - 283186-F</span>
               </div>
            </NavLink>
          </div>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => (isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses)}
                >
                  {link.name}
                </NavLink>
              ))}
              {user ? (
                <>
                   <NavLink to="/admin/dashboard" className={({ isActive }) => (isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses)}>
                    Painel
                  </NavLink>
                  <button onClick={handleLogout} className={`${linkClasses} bg-accent px-3 py-1 rounded-md`}>
                    Sair
                  </button>
                </>
              ) : (
                <NavLink to="/login" className={({ isActive }) => (isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses)}>
                  <i className="fas fa-user mr-1"></i> Login
                </NavLink>
              )}
            </div>
          </nav>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => 
                    `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-900 text-accent' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
             <div className="border-t border-gray-700 my-2"></div>
             {user ? (
                <>
                  <NavLink
                    to="/admin/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  >
                    Painel
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  Login
                </NavLink>
              )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;