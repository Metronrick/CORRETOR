import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const NewPropertyView: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [propertyData, setPropertyData] = useState({
    title: '',
    type: 'Apartamento',
    purpose: 'Venda',
    price: '',
    street: '',
    number: '',
    city: '',
    neighborhood: '',
    bedrooms: '0',
    suites: '0',
    bathrooms: '1',
    area: '',
    garageSpaces: '0',
    description: '',
  });

  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPropertyData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(e.target.files);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        setError("Você precisa estar logado para cadastrar um imóvel.");
        return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      let imageUrls: string[] = [];
      if (files && files.length > 0) {
        // FIX: Explicitly type `file` as `File` to fix type inference issue.
        const uploadPromises = Array.from(files).map(async (file: File) => {
          const fileName = `${user.id}/${Date.now()}_${file.name}`;
          const { error: uploadError } = await supabase.storage
            .from('property-images')
            .upload(fileName, file);

          if (uploadError) {
            throw new Error(`Falha no upload da imagem: ${uploadError.message}`);
          }

          const { data: { publicUrl } } = supabase.storage
            .from('property-images')
            .getPublicUrl(fileName);
          
          return publicUrl;
        });
        imageUrls = await Promise.all(uploadPromises);
      }

      const propertyToInsert = {
        ...propertyData,
        price: Number(propertyData.price) || 0,
        bedrooms: Number(propertyData.bedrooms) || 0,
        suites: Number(propertyData.suites) || 0,
        bathrooms: Number(propertyData.bathrooms) || 0,
        area: Number(propertyData.area) || 0,
        garageSpaces: Number(propertyData.garageSpaces) || 0,
        images: imageUrls,
        featured: false,
        user_id: user.id,
      };

      const { error: insertError } = await supabase.from('properties').insert([propertyToInsert]);

      if (insertError) {
        throw insertError;
      }

      setSuccess('Imóvel cadastrado com sucesso! Redirecionando...');
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao cadastrar o imóvel. Verifique os dados e tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-secondary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Cadastrar Novo Imóvel</h1>
        <p className="mt-2 text-lg">Preencha as informações abaixo para adicionar um imóvel ao seu portfólio.</p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Título do Anúncio</label>
              <input type="text" id="title" name="title" value={propertyData.title} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700">Cidade</label>
                <input type="text" id="city" name="city" value={propertyData.city} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required />
              </div>
              <div>
                <label htmlFor="neighborhood" className="block text-sm font-medium text-gray-700">Bairro</label>
                <input type="text" id="neighborhood" name="neighborhood" value={propertyData.neighborhood} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required />
              </div>
              <div>
                <label htmlFor="street" className="block text-sm font-medium text-gray-700">Rua</label>
                <input type="text" id="street" name="street" value={propertyData.street} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required />
              </div>
              <div>
                <label htmlFor="number" className="block text-sm font-medium text-gray-700">Número</label>
                <input type="text" id="number" name="number" value={propertyData.number} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tipo</label>
                    <select id="type" name="type" value={propertyData.type} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary">
                        <option>Apartamento</option>
                        <option>Casa</option>
                        <option>Terreno</option>
                        <option>Comercial</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">Finalidade</label>
                    <select id="purpose" name="purpose" value={propertyData.purpose} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary">
                        <option>Venda</option>
                        <option>Aluguel</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700">Preço (R$)</label>
                    <input type="number" id="price" name="price" value={propertyData.price} onChange={handleChange} placeholder="500000" className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required/>
                </div>
                 <div>
                    <label htmlFor="area" className="block text-sm font-medium text-gray-700">Área (m²)</label>
                    <input type="number" id="area" name="area" value={propertyData.area} onChange={handleChange} placeholder="120" className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" required/>
                </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">Quartos</label>
                    <input type="number" id="bedrooms" name="bedrooms" min="0" value={propertyData.bedrooms} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div>
                    <label htmlFor="suites" className="block text-sm font-medium text-gray-700">Suítes</label>
                    <input type="number" id="suites" name="suites" min="0" value={propertyData.suites} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">Banheiros</label>
                    <input type="number" id="bathrooms" name="bathrooms" min="0" value={propertyData.bathrooms} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div>
                    <label htmlFor="garageSpaces" className="block text-sm font-medium text-gray-700">Vagas</label>
                    <input type="number" id="garageSpaces" name="garageSpaces" min="0" value={propertyData.garageSpaces} onChange={handleChange} className="mt-1 block w-full pl-3 py-2 bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descrição</label>
              <textarea id="description" name="description" value={propertyData.description} onChange={handleChange} rows={5} className="mt-1 block w-full bg-white text-gray-900 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary" placeholder="Descreva os detalhes e diferenciais do imóvel..."></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Fotos do Imóvel</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <i className="fas fa-camera fa-2x text-gray-400"></i>
                  <div className="flex text-sm text-gray-600">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-accent hover:text-orange-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-secondary">
                      <span>Carregue os arquivos</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleFileChange} accept="image/*" />
                    </label>
                    <p className="pl-1">ou arraste e solte</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF até 10MB</p>
                </div>
              </div>
               {files && files.length > 0 && (
                    <div className="mt-2 text-sm text-gray-500">
                        {/* FIX: Explicitly type `f` as `File` to fix type inference issue. */}
                        {Array.from(files).length} arquivo(s) selecionado(s): {Array.from(files).map((f: File) => f.name).join(', ')}
                    </div>
                )}
            </div>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">{error}</div>}
            {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">{success}</div>}

            <div className="text-right">
              <button type="submit" disabled={loading} className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-accent hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-gray-400 disabled:cursor-not-allowed">
                {loading ? 'Enviando...' : 'Cadastrar Imóvel'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewPropertyView;