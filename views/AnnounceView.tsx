import React from 'react';
import { Link } from 'react-router-dom';

const AnnounceView: React.FC = () => {
  return (
    <div>
      <div className="bg-secondary text-white py-24 text-center">
        <h1 className="text-5xl font-extrabold">Anuncie seu Imóvel Conosco</h1>
        <p className="mt-4 text-xl max-w-3xl mx-auto">Venda ou alugue seu imóvel com rapidez e segurança. Conte com a expertise da Imobiliária Prime.</p>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Vantagens de Anunciar com a Prime</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-bullhorn fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Máxima Visibilidade</h3>
              <p className="text-gray-600">Anunciamos em nosso site e nos principais portais imobiliários, alcançando milhares de potenciais compradores e inquilinos.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-camera-retro fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Fotos Profissionais</h3>
              <p className="text-gray-600">Produzimos fotos e vídeos de alta qualidade que valorizam seu imóvel e atraem mais interessados.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-user-tie fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Assessoria Completa</h3>
              <p className="text-gray-600">Nossa equipe cuida de toda a burocracia, desde a avaliação até a assinatura do contrato, com total segurança jurídica.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">Pronto para dar o próximo passo?</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
                Deixe-nos ajudar a encontrar o comprador ou inquilino ideal para o seu imóvel. Fale com um de nossos especialistas hoje mesmo e agende uma avaliação sem compromisso.
            </p>
            <Link 
                to="/contato"
                className="bg-accent hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full text-lg transition duration-300 transform hover:scale-105 inline-flex items-center"
            >
                <i className="fas fa-phone-alt mr-3"></i> Fale com um Especialista
            </Link>
        </div>
      </section>
    </div>
  );
};

export default AnnounceView;
