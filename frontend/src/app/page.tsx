'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PlusCircle,
  Trash2,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  ArrowUpRight,
  ArrowDownLeft,
  User,
  LogOut,
  Settings
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_URL = 'http://localhost:3001';

interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  createdAt: string;
}

interface Stats {
  income: number;
  expense: number;
  total: number;
}

export default function Home() {
  const router = useRouter();
  const [userAvatar, setUserAvatar] = useState<string>('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<Stats>({ income: 0, expense: 0, total: 0 });
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [category, setCategory] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Verificar se usuário está logado
  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      router.push('/login');
      return;
    }
  }, [router]);

  const fetchTransactions = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/transactions`);
      setTransactions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/transactions/stats`);
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    // Verificar se usuário está logado
    const token = localStorage.getItem('userToken');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchTransactions();
    fetchStats();
    
    // Carregar avatar do usuário
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      if (parsed.avatar) {
        setUserAvatar(parsed.avatar);
      }
    }
    
    // Fechar menu do usuário ao clicar fora
    const handleClickOutside = (event: MouseEvent) => {
      if (showUserMenu) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showUserMenu, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    try {
      await axios.post(`${API_URL}/transactions`, {
        description,
        amount: Number(amount),
        type,
        category,
      });
      setDescription('');
      setAmount('');
      setCategory('');
      fetchTransactions();
      fetchStats();
    } catch (error) {
      console.error('Error creating transaction:', error);
      alert('Erro ao criar transação. Tente novamente.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta transação?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_URL}/transactions/${id}`);
      fetchTransactions();
      fetchStats();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      alert('Erro ao excluir transação. Tente novamente.');
    }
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

  const handleProfile = () => {
    router.push('/profile');
  };

  const chartData = [
    { name: 'Entradas', value: stats.income, color: '#10b981' },
    { name: 'Saídas', value: stats.expense, color: '#f43f5e' },
  ];

  const recentTransactions = transactions.slice(0, 5);

  const barData = transactions.slice(0, Math.min(7, transactions.length)).reverse().map(t => ({
    name: t.description.substring(0, 10),
    valor: t.type === 'income' ? t.amount : -t.amount,
  }));

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 flex-shrink-0">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
            NexFinance
          </h1>
          <p className="text-slate-400 mt-1">Gestão inteligente do seu dinheiro</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 hover:bg-white/5 rounded-xl p-2 transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center overflow-hidden">
                {userAvatar ? (
                  <img 
                    src={userAvatar} 
                    alt="User Avatar" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={16} className="text-white" />
                )}
              </div>
              <span className="text-sm font-medium text-slate-300">Daniel</span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 glass rounded-xl border border-white/10 overflow-hidden z-50">
                <button
                  onClick={handleProfile}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all text-left"
                >
                  <User size={16} className="text-slate-400" />
                  <span className="text-sm text-slate-300">Meu Perfil</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all text-left border-t border-white/10"
                >
                  <LogOut size={16} className="text-rose-400" />
                  <span className="text-sm text-rose-400">Sair</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 flex-shrink-0">
        <div className="glass rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp size={60} />
          </div>
          <p className="text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <ArrowUpRight size={16} /> Entradas
          </p>
          <h2 className="text-2xl font-bold">R$ {stats.income.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="mt-3 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full vibrant-gradient-income w-[70%]" />
          </div>
        </div>

        <div className="glass rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingDown size={60} />
          </div>
          <p className="text-rose-400 font-semibold mb-2 flex items-center gap-2">
            <ArrowDownLeft size={16} /> Saídas
          </p>
          <h2 className="text-2xl font-bold">R$ {stats.expense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="mt-3 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full vibrant-gradient-expense w-[40%]" />
          </div>
        </div>

        <div className="glass rounded-2xl p-4 relative overflow-hidden group border-blue-500/30">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
            <DollarSign size={60} />
          </div>
          <p className="text-blue-400 font-semibold mb-2 flex items-center gap-2">
            <Activity size={16} /> Saldo Total
          </p>
          <h2 className="text-2xl font-bold">R$ {stats.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="mt-3 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full vibrant-gradient-balance w-full" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4 flex-shrink-0">
              <PlusCircle className="text-blue-500" />
              <h3 className="text-lg font-bold">Nova Transação</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Descrição</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Ex: Aluguel, Salário..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-400">Valor (R$)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="0.00"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={cn(
                    "p-3 rounded-xl border transition-all flex items-center justify-center gap-2 text-sm",
                    type === 'income'
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                      : "bg-slate-800/50 border-white/5 text-slate-400 hover:bg-slate-800"
                  )}
                >
                  <ArrowUpRight size={16} /> Entrada
                </button>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={cn(
                    "p-3 rounded-xl border transition-all flex items-center justify-center gap-2 text-sm",
                    type === 'expense'
                      ? "bg-rose-500/20 border-rose-500 text-rose-400"
                      : "bg-slate-800/50 border-white/5 text-slate-400 hover:bg-slate-800"
                  )}
                >
                  <ArrowDownLeft size={16} /> Saída
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-400">Categoria</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Ex: Lazer, Alimentação..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                Adicionar Transação
              </button>
            </form>
          </div>
        </div>

        {/* Chart Section */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
              <div className="flex items-center gap-2">
                <BarChart3 className="text-blue-500" />
                <h3 className="text-lg font-bold">Resumo Analítico</h3>
              </div>
              <div className="text-sm text-slate-400">Últimos 7 registros</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[200px] mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `R$${val}`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc' }}
                    itemStyle={{ color: '#60a5fa' }}
                  />
                  <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.valor > 0 ? '#10b981' : '#f43f5e'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* History Table */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center flex-shrink-0">
                <h3 className="text-lg font-bold">Histórico Recente</h3>
                <button className="text-blue-400 text-sm hover:underline">Ver tudo</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-sm uppercase tracking-wider">
                      <th className="px-6 py-3 font-semibold">Descrição</th>
                      <th className="px-6 py-3 font-semibold">Categoria</th>
                      <th className="px-6 py-3 font-semibold">Data</th>
                      <th className="px-6 py-3 font-semibold">Valor</th>
                      <th className="px-6 py-3 font-semibold">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((t) => (
                      <tr key={t.id} className="border-t border-white/5 hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-3 font-medium">{t.description}</td>
                        <td className="px-6 py-3">
                          <span className="bg-slate-800 text-slate-400 px-3 py-1 rounded-full text-xs">
                            {t.category}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-slate-400 text-sm">
                          {new Date(t.createdAt).toLocaleDateString('pt-BR')}
                        </td>
                        <td className={cn(
                          "px-6 py-3 font-bold",
                          t.type === 'income' ? "text-emerald-400" : "text-rose-400"
                        )}>
                          {t.type === 'income' ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-3">
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {recentTransactions.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                          Nenhuma transação encontrada. Comece adicionando uma!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
