'use client';

import { useState, useEffect, useRef } from 'react';
import { User, Mail, Phone, Calendar, Edit2, Save, X, ArrowLeft, Camera, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  joinDate: string;
  avatar: string;
}

export default function Profile() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Daniel',
    email: 'daniel@exemplo.com',
    phone: '(11) 98765-4321',
    birthDate: '1990-01-01',
    joinDate: '2024-01-01',
    avatar: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  // Verificar se usuário está logado
  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      router.push('/login');
      return;
    }
  }, [router]);

  useEffect(() => {
    // Carregar dados do localStorage ou API
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(parsed);
      setEditedProfile(parsed);
      if (parsed.avatar) {
        setAvatarPreview(parsed.avatar);
      }
    }
  }, []);

  const handleSave = () => {
    const updatedProfile = { ...editedProfile, avatar: avatarPreview };
    setProfile(updatedProfile);
    setEditedProfile(updatedProfile);
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    setIsEditing(false);
    alert('Perfil atualizado com sucesso!');
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setAvatarPreview(profile.avatar);
    setIsEditing(false);
  };

  const handleLogout = () => {
    if (confirm('Tem certeza que deseja sair?')) {
      // Limpar dados do usuário
      localStorage.removeItem('userToken');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userProfile');
      
      // Redirecionar para página de login
      router.push('/login');
    }
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatarPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => router.push('/')}
          className="p-2 hover:bg-white/5 rounded-lg transition-all"
        >
          <ArrowLeft className="text-slate-400" size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold">Meu Perfil</h1>
          <p className="text-slate-400 mt-1">Gerencie suas informações pessoais</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Section */}
        <div className="lg:col-span-1">
          <div className="glass rounded-3xl p-6 text-center">
            <div className="relative inline-block mb-6">
              {avatarPreview ? (
                <img 
                  src={avatarPreview} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <User size={48} className="text-white" />
                </div>
              )}
              
              {isEditing && (
                <button
                  onClick={triggerFileUpload}
                  className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-all"
                  title="Alterar foto"
                >
                  <Camera size={18} />
                </button>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
            
            <h2 className="text-xl font-bold mb-2">{profile.name}</h2>
            <p className="text-slate-400 text-sm mb-6">Membro desde {new Date(profile.joinDate).toLocaleDateString('pt-BR')}</p>
            
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Edit2 size={18} />
                Editar Perfil
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  Salvar
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <X size={18} />
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Information Section */}
        <div className="lg:col-span-2">
          <div className="glass rounded-3xl p-6">
            <h3 className="text-xl font-bold mb-6">Informações Pessoais</h3>
            
            <div className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <User size={16} />
                  Nome Completo
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                ) : (
                  <p className="text-slate-200 p-3 bg-slate-800/30 rounded-xl">{profile.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <Mail size={16} />
                  E-mail
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                ) : (
                  <p className="text-slate-200 p-3 bg-slate-800/30 rounded-xl">{profile.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <Phone size={16} />
                  Telefone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                ) : (
                  <p className="text-slate-200 p-3 bg-slate-800/30 rounded-xl">{profile.phone}</p>
                )}
              </div>

              {/* Birth Date */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <Calendar size={16} />
                  Data de Nascimento
                </label>
                {isEditing ? (
                  <input
                    type="date"
                    value={editedProfile.birthDate}
                    onChange={(e) => handleInputChange('birthDate', e.target.value)}
                    className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                ) : (
                  <p className="text-slate-200 p-3 bg-slate-800/30 rounded-xl">
                    {new Date(profile.birthDate).toLocaleDateString('pt-BR', { 
                      day: '2-digit', 
                      month: '2-digit', 
                      year: 'numeric' 
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-lg font-semibold mb-4">Estatísticas da Conta</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-800/30 rounded-xl p-4 text-center hover:bg-slate-800/50 transition-all">
                  <p className="text-2xl font-bold text-blue-400">0</p>
                  <p className="text-sm text-slate-400">Transações</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center hover:bg-slate-800/50 transition-all">
                  <p className="text-2xl font-bold text-emerald-400">R$ 0,00</p>
                  <p className="text-sm text-slate-400">Total Investido</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center hover:bg-slate-800/50 transition-all">
                  <p className="text-2xl font-bold text-purple-400">0%</p>
                  <p className="text-sm text-slate-400">Metas Atingidas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
