
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import type { Property } from '../types';
import PropertyCard from '../components/PropertyCard';
import NotFoundView from './NotFoundView';

const PropertyDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [relatedProperties, setRelatedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) {
        setLoading(false);
        setError('ID do imóvel não fornecido.');
        return;
      }
      
      window.scrollTo(0, 0);
      setLoading(true);
      setError(null);
      
      const { data, error: propertyError } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();
        
      if (propertyError || !data) {
        console.error('Error fetching property:', propertyError);
        setError('Imóvel não encontrado.');
        setProperty(null);
      } else {
        setProperty(data);
        
        const { data: relatedData, error: relatedError } = await supabase
          .from('properties')
          .select('*')
          .eq('type', data.type)
          .neq('id', data.id)
          .limit(3);
        
        if (relatedError) {
          console.error('Error fetching related properties:', relatedError);
        } else {
          setRelatedProperties(relatedData || []);
        }
      }
      setLoading(false);
    };

    fetchProperty();
  }, [id]);

  useEffect(() => {
    if (property?.images && property.images.length > 0) {
      setMainImage(property.images[0]);
    } else {
      setMainImage('https://picsum.photos/seed/placeholder/800/600');
    }
  }, [property]);

  if (loading) {
    return <div className="text-center py-40">Carregando detalhes do imóvel...</div>;
  }
  
  if (error || !property) {
    return <NotFoundView />;
  }

  const formattedPrice = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price);
  const fullAddress = `${property.street || 'Rua não informada'}, ${property.number || 'S/N'} - ${property.neighborhood || 'Bairro não informado'}, ${property.city || 'Cidade não informada'}`;


  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-primary">{property.title}</h1>
            <p className="text-lg text-gray-600 mt-2 flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>
                {fullAddress}
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <img src={mainImage} alt={property.title} className="w-full h-auto max-h-[500px] object-cover rounded-lg shadow-lg mb-4" />
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {property.images && property.images.length > 0 ? (
                    property.images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`${property.title} - view ${index + 1}`}
                        className={`w-24 h-24 object-cover rounded-md cursor-pointer border-4 flex-shrink-0 ${mainImage === img ? 'border-accent' : 'border-transparent'}`}
                        onClick={() => setMainImage(img)}
                    />
                    ))
                ) : (
                    <p className="text-gray-500">Nenhuma imagem adicional disponível.</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="prose max-w-none">
                <h2 className="text-2xl font-bold text-primary mb-4">Descrição</h2>
                <p className="text-gray-700 whitespace-pre-line">{property.description || 'Nenhuma descrição fornecida.'}</p>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="bg-gray-100 p-6 rounded-lg shadow-md sticky top-24">
              <p className="text-4xl font-bold text-accent mb-4">
                {formattedPrice}
                <span className="text-lg font-normal text-gray-600">{property.purpose === 'Aluguel' && ' /mês'}</span>
              </p>
              
              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 text-lg mb-6 border-t border-b py-6 border-gray-300">
                <div className="flex items-center"><i className="fas fa-bed w-6 mr-2 text-secondary"></i><span><strong>{property.bedrooms}</strong> Quartos</span></div>
                <div className="flex items-center"><i className="fas fa-shower w-6 mr-2 text-secondary"></i><span><strong>{property.suites}</strong> Suítes</span></div>
                <div className="flex items-center"><i className="fas fa-bath w-6 mr-2 text-secondary"></i><span><strong>{property.bathrooms}</strong> Banheiros</span></div>
                <div className="flex items-center"><i className="fas fa-car w-6 mr-2 text-secondary"></i><span><strong>{property.garageSpaces}</strong> Vagas</span></div>
                <div className="flex items-center col-span-2"><i className="fas fa-ruler-combined w-6 mr-2 text-secondary"></i><span><strong>{property.area} m²</strong> de Área</span></div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 flex items-center justify-center">
                  <i className="far fa-calendar-alt mr-2"></i> Agendar Visita
                </button>
                <button className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 px-4 rounded-md transition duration-300 flex items-center justify-center">
                  <i className="far fa-envelope mr-2"></i> Enviar Mensagem
                </button>
                 <button className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 flex items-center justify-center">
                  <i className="fas fa-share-alt mr-2"></i> Compartilhar
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Map */}
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-4">Localização</h2>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center text-gray-500">
                <p>Simulação do Google Maps</p>
            </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-primary mb-6">Imóveis Relacionados</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailView;