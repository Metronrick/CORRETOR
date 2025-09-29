import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import type { Property } from '../types';

const AdminDashboardView: React.FC = () => {
    const { user } = useAuth();
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProperties = async () => {
            if (!user) return;
            try {
                setLoading(true);
                // Fetch only properties belonging to the logged-in user
                const { data, error } = await supabase
                    .from('properties')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });

                if (error) {
                    throw error;
                }
                setProperties(data || []);
            } catch (err: any) {
                setError('Não foi possível carregar os imóveis. Tente novamente mais tarde.');
                console.error("Error fetching properties:", err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, [user]);

    const handleDelete = async (propertyId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este imóvel? Esta ação não pode ser desfeita.')) {
            try {
                const { error: deleteError } = await supabase
                    .from('properties')
                    .delete()
                    .eq('id', propertyId);

                if (deleteError) {
                    throw deleteError;
                }

                setProperties(currentProperties => currentProperties.filter(p => p.id !== propertyId));
            } catch (err: any) {
                setError('Falha ao excluir o imóvel. Tente novamente.');
                console.error("Error deleting property:", err.message);
            }
        }
    };
    
    return (
        <div>
            <div className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold">Painel do Corretor</h1>
                    <p className="mt-2 text-lg">Bem-vindo, {user?.email}!</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-primary">Seus Imóveis Cadastrados</h2>
                    <Link
                        to="/admin/imoveis/novo"
                        className="bg-accent hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 flex items-center"
                    >
                        <i className="fas fa-plus mr-2"></i> Adicionar Imóvel
                    </Link>
                </div>

                {error && <p className="text-center py-4 text-red-500 bg-red-100 rounded-md mb-4">{error}</p>}

                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        {loading ? (
                            <p className="text-center py-10">Carregando imóveis...</p>
                        ) : properties.length === 0 ? (
                            <p className="text-center py-10 text-gray-500">Você ainda não cadastrou nenhum imóvel.</p>
                        ) : (
                            <table className="min-w-full">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="text-left py-3 px-4 font-semibold text-sm">Título</th>
                                        <th className="text-left py-3 px-4 font-semibold text-sm">Tipo</th>
                                        <th className="text-left py-3 px-4 font-semibold text-sm">Preço</th>
                                        <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                                        <th className="text-left py-3 px-4 font-semibold text-sm">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-700">
                                    {properties.map((prop, index) => (
                                        <tr key={prop.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} border-b`}>
                                            <td className="text-left py-3 px-4">{prop.title}</td>
                                            <td className="text-left py-3 px-4">{prop.type}</td>
                                            <td className="text-left py-3 px-4">
                                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(prop.price)}
                                            </td>
                                            <td className="text-left py-3 px-4">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${prop.featured ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                                                    {prop.featured ? 'Destaque' : 'Padrão'}
                                                </span>
                                            </td>
                                            <td className="text-left py-3 px-4">
                                                <Link to={`/admin/imoveis/${prop.id}/editar`} className="text-secondary hover:text-blue-700 p-1" title="Editar">
                                                    <i className="fas fa-pencil-alt"></i>
                                                </Link>
                                                <button onClick={() => handleDelete(prop.id)} className="text-red-500 hover:text-red-700 p-1 ml-2" title="Excluir">
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardView;