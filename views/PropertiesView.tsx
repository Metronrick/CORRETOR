

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { supabase } from '../lib/supabaseClient';
import type { Property } from '../types';

const PropertiesView: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    type: searchParams.get('type') || 'Todos',
    purpose: searchParams.get('purpose') || 'Todos',
    bedrooms: searchParams.get('bedrooms') || 'Qualquer',
    priceRange: searchParams.get('priceRange') || '10000000',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;
  
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      window.scrollTo(0, 0);

      let query = supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

      const keyword = searchParams.get('keyword');
      if (keyword) {
        query = query.or(`title.ilike.%${keyword}%,description.ilike.%${keyword}%,city.ilike.%${keyword}%,neighborhood.ilike.%${keyword}%`);
      }
      
      const type = searchParams.get('type');
      if (type && type !== 'Todos') {
        query = query.eq('type', type);
      }

      const purpose = searchParams.get('purpose');
      if (purpose && purpose !== 'Todos') {
        query = query.eq('purpose', purpose);
      }
      
      const bedrooms = searchParams.get('bedrooms');
      if (bedrooms && bedrooms !== 'Qualquer') {
        const minBedrooms = parseInt(bedrooms.replace('+', ''), 10);
        query = query.gte('bedrooms', minBedrooms);
      }

      const priceRange = searchParams.get('priceRange');
      if (priceRange) {
        query = query.lte('price', parseInt(priceRange, 10));
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching properties:', error);
        setError('Não foi possível carregar os imóveis.');
      } else {
        setProperties(data || []);
      }
      setLoading(false);
      setCurrentPage(1);
    };

    fetchProperties();
    
    setFilters({
      keyword: searchParams.get('keyword') || '',
      type: searchParams.get('type') || 'Todos',
      purpose: searchParams.get('purpose') || 'Todos',
      bedrooms: searchParams.get('bedrooms') || 'Qualquer',
      priceRange: searchParams.get('priceRange') || '10000000',
    });

  }, [searchParams]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({...prev, [name]: value}));
  };

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams();
    if (filters.keyword) newParams.set('keyword', filters.keyword);
    if (filters.type !== 'Todos') newParams.set('type', filters.type);
    if (filters.purpose !== 'Todos') newParams.set('purpose', filters.purpose);
    if (filters.bedrooms !== 'Qualquer') newParams.set('bedrooms', filters.bedrooms);
    if (filters.priceRange !== '10000000') newParams.set('priceRange', filters.priceRange);
    setSearchParams(newParams);
  };

  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = properties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = Math.ceil(properties.length / propertiesPerPage);

  const paginate = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-gray-50">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Nossos Imóveis</h1>
        <p className="mt-2 text-lg">Encontre o lugar perfeito para chamar de seu.</p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <aside className="w-full lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="text-xl font-bold text-primary mb-4">Filtros Avançados</h3>
              <form className="space-y-4" onSubmit={handleFilterSubmit}>
                 <div>
                    <label htmlFor="keyword" className="block text-sm font-medium text-gray-700">Palavra-chave</label>
                    <input type="text" id="keyword" name="keyword" placeholder="Ex: Piscina, varanda" value={filters.keyword} onChange={handleFilterChange} className="mt-1 block w-full pl-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900"/>
                </div>
                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tipo</label>
                    <select id="type" name="type" value={filters.type} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900">
                        <option>Todos</option>
                        <option>Apartamento</option>
                        <option>Casa</option>
                        <option>Terreno</option>
                        <option>Comercial</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">Finalidade</label>
                    <select id="purpose" name="purpose" value={filters.purpose} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900">
                        <option>Todos</option>
                        <option>Venda</option>
                        <option>Aluguel</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">Quartos</label>
                    <select id="bedrooms" name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md bg-white text-gray-900">
                        <option>Qualquer</option>
                        <option>1+</option>
                        <option>2+</option>
                        <option>3+</option>
                        <option>4+</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700">Preço até</label>
                    <input type="range" id="priceRange" name="priceRange" min="50000" max="10000000" step="50000" value={filters.priceRange} onChange={handleFilterChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    <div className="text-center text-sm text-gray-600 mt-1">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(parseInt(filters.priceRange))}
                    </div>
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                    Aplicar Filtros
                </button>
              </form>
            </div>
          </aside>

          {/* Listings */}
          <main className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">{properties.length} imóveis encontrados</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-secondary text-white' : 'bg-white text-gray-600'}`}>
                  <i className="fas fa-th-large"></i>
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-secondary text-white' : 'bg-white text-gray-600'}`}>
                  <i className="fas fa-bars"></i>
                </button>
              </div>
            </div>
            
            {loading ? (
                <p className="text-center py-10">Buscando imóveis...</p>
            ) : error ? (
                <p className="text-center py-10 text-red-500">{error}</p>
            ) : properties.length === 0 ? (
                <p className="text-center py-10 text-gray-500">Nenhum imóvel encontrado com os filtros aplicados.</p>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                {currentProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
              </div>
            ) : (
                <div className="space-y-6">
                    {currentProperties.map(prop => <PropertyCard key={prop.id} property={prop} />)}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                <nav className="inline-flex rounded-md shadow">
                    <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50"
                    >
                    Anterior
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => paginate(i + 1)}
                        className={`px-4 py-2 text-sm font-medium border-t border-b border-gray-300 ${currentPage === i + 1 ? 'bg-secondary text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                    >
                        {i + 1}
                    </button>
                    ))}
                    <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50"
                    >
                    Próximo
                    </button>
                </nav>
                </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default PropertiesView;