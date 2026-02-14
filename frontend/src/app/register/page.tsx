'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, Mail, User, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    if (password.length < 6) {
      alert('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    if (password !== confirmPassword) {
      alert('As senhas não conferem');
      return;
    }

    setIsLoading(true);
    try {
      // Simulação de cadastro
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Persistência simples (simulação)
      localStorage.setItem('userToken', 'demo-token');
      localStorage.setItem('userName', name);
      localStorage.setItem('userEmail', email);

      const existingProfileRaw = localStorage.getItem('userProfile');
      if (!existingProfileRaw) {
        localStorage.setItem(
          'userProfile',
          JSON.stringify({
            name,
            email,
            phone: '',
            birthDate: '1990-01-01',
            joinDate: '2026-01-01',
            avatar: '',
          })
        );
      }

      router.push('/');
    } catch (error) {
      console.error('Erro no cadastro:', error);
      alert('Erro ao criar conta. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="h-screen overflow-hidden flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
            NexFinance
          </h1>
          <p className="text-slate-400 mt-2">Crie sua conta para começar</p>
        </div>

        {/* Register Form */}
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <UserPlus className="text-blue-500" size={24} />
              <h2 className="text-2xl font-bold text-white">Cadastro</h2>
            </div>
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="p-2 hover:bg-white/5 rounded-lg transition-all"
              title="Voltar para login"
            >
              <ArrowLeft className="text-slate-400" size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Nome</label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white placeholder-slate-400"
                  placeholder="Seu nome"
                  required
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400">E-mail</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white placeholder-slate-400"
                  placeholder="seu@email.com"
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400">Senha</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 pl-11 pr-11 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white placeholder-slate-400"
                  placeholder="••••••••••"
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400">Confirmar senha</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 pl-11 pr-11 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white placeholder-slate-400"
                  placeholder="••••••••••"
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2",
                isLoading && "opacity-50 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Criar conta
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-slate-400 text-sm">
              Já tem uma conta?{' '}
              <button
                onClick={() => router.push('/login')}
                className="text-blue-400 hover:text-blue-300 hover:underline transition-colors"
              >
                Entrar
              </button>
            </p>
          </div>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-slate-500 text-sm">© 2026 NexFinance. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
