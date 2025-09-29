
import React from 'react';
import { AGENTS } from '../constants';

const AboutView: React.FC = () => {
  return (
    <div>
      <div className="relative bg-primary text-white py-24 text-center">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative">
            <h1 className="text-5xl font-extrabold">Sobre o Corretor Rodrigo Massignan</h1>
            <p className="mt-4 text-xl">Conectando pessoas e propriedades desde 2024.</p>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-primary mb-4">Nossa História</h2>
                    <p className="text-gray-600 mb-4">
                        Rodrigo Massignan não é apenas um corretor de imóveis. Ele é um guia para quem busca mais do que uma simples transação — para quem deseja encontrar o lugar perfeito para transformar projetos em realidade e sonhos em conquistas.

Com uma visão estratégica do mercado, Rodrigo alia conhecimento profundo, dedicação incansável e uma paixão genuína por conectar pessoas a oportunidades únicas. Cada cliente é tratado de forma personalizada, com atenção aos detalhes que realmente importam: segurança, confiança e valorização do patrimônio.

Sua missão vai além de vender ou alugar imóveis. Rodrigo Massignan acredita em construir relações sólidas, baseadas em transparência e compromisso. Para ele, cada imóvel representa histórias, planos e conquistas futuras — e por isso, cada negociação é conduzida com seriedade e propósito.

Se você procura alguém que vá além do óbvio, que enxergue possibilidades onde outros só veem paredes, e que esteja ao seu lado em cada etapa do processo, encontrou o profissional certo. Rodrigo Massignan está pronto para transformar sua jornada imobiliária em uma experiência marcante, segura e inesquecível.
                    </p>
                    <p className="text-gray-600">
                        Nossa equipe é formada por um profissional experiente e dedicado, que esta em constante atualização para oferecer as melhores oportunidades e a assessoria mais completa em todas as etapas da negociação.
                    </p>
                </div>
                <div>
                    <img src="https://storage.googleapis.com/assets-site-maxxtech/corretor/sobre%20nos.png" alt="Nosso escritório" className="rounded-lg shadow-2xl"/>
                </div>
            </div>
        </div>
      </div>

      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">Missão</h3>
              <p className="text-gray-600">Oferecer soluções imobiliárias com excelência, superando as expectativas de nossos clientes através de um atendimento personalizado e ético.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">Visão</h3>
              <p className="text-gray-600">Ser a imobiliária de referência na região, reconhecida pela inovação, confiabilidade e pela satisfação de nossos clientes e colaboradores.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">Valores</h3>
              <p className="text-gray-600">Ética, Transparência, Comprometimento, Inovação e Respeito às pessoas.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Nossa Equipe</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {AGENTS.map(agent => (
              <div key={agent.id} className="text-center group">
                <div className="relative">
                  <img src={agent.imageUrl} alt={agent.name} className="w-full h-80 object-cover rounded-lg shadow-md mb-4 grayscale group-hover:grayscale-0 transition duration-500" />
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-40 transition duration-500 rounded-lg"></div>
                </div>
                <h4 className="text-xl font-semibold text-primary">{agent.name}</h4>
                <p className="text-accent">{agent.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutView;