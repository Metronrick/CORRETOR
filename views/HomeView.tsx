

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { TESTIMONIALS } from '../constants';
import { supabase } from '../lib/supabaseClient';
import type { Property } from '../types';

const HomeView: React.FC = () => {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [searchCriteria, setSearchCriteria] = useState({
    type: 'Apartamento',
    purpose: 'Venda',
    location: '',
  });

  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('featured', true)
        .limit(3);

      if (error) {
        console.error('Error fetching featured properties:', error);
      } else {
        setFeaturedProperties(data || []);
      }
      setLoading(false);
    };

    fetchFeaturedProperties();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setSearchCriteria(prev => ({ ...prev, [id]: value }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (searchCriteria.type) query.append('type', searchCriteria.type);
    if (searchCriteria.purpose) query.append('purpose', searchCriteria.purpose);
    if (searchCriteria.location) query.append('keyword', searchCriteria.location);
    
    navigate(`/imoveis?${query.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/hero/1920/1080')` }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">Encontre o imóvel dos seus sonhos</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-8">A melhor seleção de imóveis para comprar ou alugar está aqui.</p>
          <Link to="/imoveis" className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Ver Imóveis
          </Link>
        </div>
      </section>

      {/* Quick Search Bar */}
      <section className="bg-gray-100 py-8 -mt-16 relative z-10 mx-4 md:mx-auto max-w-5xl rounded-lg shadow-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end" onSubmit={handleSearchSubmit}>
                <div className="w-full">
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tipo de Imóvel</label>
                    <select id="type" value={searchCriteria.type} onChange={handleSearchChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900">
                        <option>Apartamento</option>
                        <option>Casa</option>
                        <option>Terreno</option>
                        <option>Comercial</option>
                    </select>
                </div>
                <div className="w-full">
                    <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">Finalidade</label>
                    <select id="purpose" value={searchCriteria.purpose} onChange={handleSearchChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900">
                        <option>Venda</option>
                        <option>Aluguel</option>
                    </select>
                </div>
                 <div className="w-full lg:col-span-1">
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">Localização</label>
                    <input type="text" id="location" placeholder="Cidade ou bairro" value={searchCriteria.location} onChange={handleSearchChange} className="mt-1 block w-full pl-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900"/>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-secondary text-white font-bold py-2 px-4 rounded-md transition duration-300 flex items-center justify-center h-10 mt-1">
                    <i className="fas fa-search mr-2"></i> Buscar
                </button>
            </form>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">Imóveis em Destaque</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Uma seleção especial de imóveis que combinam conforto, localização e uma excelente oportunidade de investimento.</p>
          {loading ? (
            <p className="text-center">Carregando imóveis em destaque...</p>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
            </div>
          ) : (
            <p className="text-center text-gray-600">Nenhum imóvel em destaque no momento.</p>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Por que escolher a Imobiliária Prime?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-shield-alt fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Segurança e Confiança</h3>
              <p className="text-gray-600">Processos transparentes e assessoria jurídica completa para garantir um negócio seguro.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-headset fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Atendimento Personalizado</h3>
              <p className="text-gray-600">Nossos corretores estão prontos para entender suas necessidades e encontrar o imóvel perfeito para você.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-accent text-white rounded-full h-20 w-20 flex items-center justify-center mb-4">
                <i className="fas fa-search-location fa-2x"></i>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Ampla Carteira de Imóveis</h3>
              <p className="text-gray-600">As melhores opções de imóveis da região, selecionadas criteriosamente para você.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">O que nossos clientes dizem</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(testimonial => (
              <div key={testimonial.id} className="bg-gray-50 p-8 rounded-lg shadow-sm text-center">
                <img src={testimonial.imageUrl} alt={testimonial.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-accent" />
                <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="bg-secondary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Ainda com dúvidas?</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">Nossa equipe de especialistas está pronta para te ajudar. Fale conosco agora mesmo!</p>
            <a
                href="https://wa.me/5519991040138"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105 inline-flex items-center"
            >
                <i className="fab fa-whatsapp mr-3"></i> Fale agora no WhatsApp
            </a>
        </div>
      </section>
    </div>
  );
};

export default HomeView;