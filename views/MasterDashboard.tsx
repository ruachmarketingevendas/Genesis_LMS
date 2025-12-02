
import React, { useState } from 'react';
import { Client, ThemeConfig } from '../types';
import { MOCK_CLIENTS } from '../constants';
import { LayoutGrid, Plus, Globe, LogIn } from 'lucide-react';

interface MasterDashboardProps {
  onSelectClient: (client: Client) => void;
}

export const MasterDashboard: React.FC<MasterDashboardProps> = ({ onSelectClient }) => {
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState('');

  const handleCreateClient = () => {
    const newClient: Client = {
      id: `client_${Date.now()}`,
      name: newClientName,
      subdomain: newClientName.toLowerCase().replace(/\s+/g, '-'),
      theme: {
        appName: newClientName,
        primaryColor: '#E50914',
        backgroundColor: '#141414',
        headerColor: '#000000',
        textColor: '#ffffff',
        logoUrl: '',
        fontFamily: 'Inter'
      },
      users: [],
      courses: [],
      paths: []
    };
    setClients([...clients, newClient]);
    setIsModalOpen(false);
    setNewClientName('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      <header className="max-w-6xl mx-auto mb-12 flex justify-between items-center border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            Gênesis Master Admin
          </h1>
          <p className="text-gray-400 mt-2">Gerenciamento Multi-Tenant (Empresas)</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition"
        >
          <Plus className="w-5 h-5" /> Nova Empresa
        </button>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map(client => (
            <div 
              key={client.id} 
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-gray-700 rounded-lg">
                  <Globe className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs font-mono bg-black/30 px-2 py-1 rounded text-gray-400">
                  {client.subdomain}.genesis.com
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{client.name}</h3>
              <p className="text-sm text-gray-400 mb-6">
                {client.users.length} Usuários • {client.courses.length} Cursos
              </p>

              <button 
                onClick={() => onSelectClient(client)}
                className="w-full bg-gray-700 group-hover:bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <LogIn className="w-4 h-4" /> Acessar Painel do Cliente
              </button>
            </div>
          ))}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-8 rounded-xl w-full max-w-md border border-gray-700">
            <h2 className="text-2xl font-bold mb-6">Cadastrar Nova Empresa</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome da Empresa</label>
                <input 
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                  placeholder="Ex: Coca Cola"
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-transparent border border-gray-600 text-white py-3 rounded-lg hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCreateClient}
                  disabled={!newClientName}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Criar Instância
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
