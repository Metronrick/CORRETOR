import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const EditPropertyView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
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
    featured: false,
  });
  
  const [initialImages, setInitialImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id || !user) {
        setError("Imóvel não encontrado ou usuário não autenticado.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const { data: property, error: propertyError } = await supabase
          .from('properties')
          .select('*')
          .eq('id', id)
          .eq('user_id', user.id)
          .single();

        if (propertyError || !property) {
          throw new Error('Imóvel não encontrado ou você não tem permissão para editá-lo.');
        }

        setPropertyData({
          title: property.title,
          type: property.type,
          purpose: property.purpose,
          price: String(property.price),
          street: property.street || '',
          number: property.number || '',
          city: property.city || '',
          neighborhood: property.neighborhood || '',
          bedrooms: String(property.bedrooms),
          suites: String(property.suites),
          bathrooms: String(property.bathrooms),
          area: String(property.area),
          garageSpaces: String(property.garageSpaces),
          description: property.description || '',
          featured: property.featured || false,
        });
        setInitialImages(property.images || []);

      } catch (err: any) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id, user]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setPropertyData(prev => ({ ...prev, [name]: checked }));
    } else {
        setPropertyData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNewFiles(e.target.files);
    }
  };
  
  const handleRemoveImage = (imageUrl: string) => {
    setInitialImages(currentImages => currentImages.filter(img => img !== imageUrl));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) {
        setError("Ação não permitida.");
        return;
    }
    setUpdating(true);
    setError(null);
    setSuccess(null);

    try {
      let newImageUrls: string[] = [];
      if (newFiles && newFiles.length > 0) {
        // FIX: Explicitly type `file` as `File` to fix type inference issue.
        const uploadPromises = Array.from(newFiles).map(async (file: File) => {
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
        newImageUrls = await Promise.all(uploadPromises);
      }

      const allImages = [...initialImages, ...newImageUrls];

      const propertyToUpdate = {
        ...propertyData,
        price: Number(propertyData.price) || 0,
        bedrooms: Number(propertyData.bedrooms) || 0,
        suites: Number(propertyData.suites) || 0,
        bathrooms: Number(propertyData.bathrooms) || 0,
        area: Number(propertyData.area) || 0,
        garageSpaces: Number(propertyData.garageSpaces) || 0,
        images: allImages,
      };

      const { error: updateError } = await supabase
        .from('properties')
        .update(propertyToUpdate)
        .eq('id', id);

      if (updateError) {
        throw updateError;
      }

      setSuccess('Imóvel atualizado com sucesso! Redirecionando...');
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao atualizar o imóvel.');
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
      return <div className="text-center py-40">Carregando dados do imóvel...</div>;
  }

  if (error && !propertyData.title) {
      return <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 max-w-4xl mx-auto my-10" role="alert">
        <p className="font-bold">Erro ao Carregar</p>
        <p>{error}</p>
      </div>;
  }

  return (
    <div>
      <div className="bg-secondary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Editar Imóvel</h1>
        <p className="mt-2 text-lg">Atualize as informações do seu imóvel.</p>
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
            
            <div className="flex items-center">
                <input id="featured" name="featured" type="checkbox" checked={propertyData.featured} onChange={handleChange} className="h-4 w-4 text-accent focus:ring-secondary border-gray-300 rounded" />
                <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">Marcar como destaque na página inicial?</label>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Imagens Atuais</label>
                {initialImages.length > 0 ? (
                    <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                        {initialImages.map(img => (
                            <div key={img} className="relative">
                                <img src={img} alt="Imagem do imóvel" className="w-full h-24 object-cover rounded-md" />
                                <button type="button" onClick={() => handleRemoveImage(img)} className="absolute top-0 right-0 bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs -mt-2 -mr-2 hover:bg-red-700">&times;</button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500 mt-1">Nenhuma imagem cadastrada.</p>
                )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Adicionar Novas Fotos</label>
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
               {newFiles && newFiles.length > 0 && (
                    <div className="mt-2 text-sm text-gray-500">
                        {Array.from(newFiles).length} novo(s) arquivo(s) selecionado(s).
                    </div>
                )}
            </div>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">{error}</div>}
            {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">{success}</div>}

            <div className="text-right">
              <button type="submit" disabled={updating} className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-accent hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-gray-400 disabled:cursor-not-allowed">
                {updating ? 'Atualizando...' : 'Salvar Alterações'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditPropertyView;