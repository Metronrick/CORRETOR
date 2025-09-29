
import React from 'react';
import { Link } from 'react-router-dom';
import type { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
      <Link to={`/imoveis/${property.id}`} className="block">
        <div className="relative">
          <img 
            src={property.images[0]} 
            alt={property.title}
            className="w-full h-56 object-cover"
            loading="lazy"
          />
          <div className="absolute top-0 right-0 bg-accent text-white px-3 py-1 m-2 rounded-md text-sm font-semibold">
            {property.purpose}
          </div>
           <div className="absolute bottom-0 left-0 bg-primary bg-opacity-75 text-white px-4 py-2">
            <p className="text-xl font-bold">{formattedPrice} {property.purpose === 'Aluguel' && '/mês'}</p>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-primary mb-2 truncate group-hover:text-accent transition duration-300">{property.title}</h3>
          <p className="text-gray-600 mb-4 flex items-center">
            <i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>
            {property.neighborhood}, {property.city}
          </p>
          <div className="flex justify-between items-center text-gray-700 border-t pt-4">
            <div className="flex items-center" title="Quartos">
              <i className="fas fa-bed mr-2 text-secondary"></i>
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center" title="Banheiros">
              <i className="fas fa-bath mr-2 text-secondary"></i>
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center" title="Área">
              <i className="fas fa-ruler-combined mr-2 text-secondary"></i>
              <span>{property.area} m²</span>
            </div>
            <div className="flex items-center" title="Vagas de Garagem">
              <i className="fas fa-car mr-2 text-secondary"></i>
              <span>{property.garageSpaces}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;