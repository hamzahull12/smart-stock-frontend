'use client'; // WAJIB untuk interaksi form

import React, { useState } from 'react';
import { Lock, User, UserPlus, ShieldCheck, Sparkles, ArrowLeft, BadgeCheck, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '@/src/lib/axios'; // Pastikan file axios.ts sudah kamu buat sebelumnya

export default function RegisterPage() {
  // 1. State untuk menampung data input
  const [formData, setFormData] = useState({
    fullname: '',
    username: '',
    password: '',
    role: 'admin' // Statis sesuai permintaan API kamu
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const router = useRouter();

  // 2. Fungsi untuk menangani perubahan input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Fungsi Submit ke API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await api.post('/users/register', formData);
      setMessage({ type: 'success', text: 'Akun berhasil dibuat! Mengalihkan...' });
      
      // Tunggu 2 detik lalu pindah ke login
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err: any) {
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Terjadi kesalahan saat mendaftar.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        {/* Card Container */}
        <div className="bg-zinc-900/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-10 border border-white/5 relative">
          
          <Link href="/login" className="absolute top-8 left-8 flex items-center gap-2 text-[10px] font-black text-zinc-500 hover:text-white transition-colors tracking-widest uppercase">
            <ArrowLeft size={14} /> Back
          </Link>

          <div className="mb-6 mt-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">Sign Up</h2>
            <p className="text-zinc-500 text-sm mt-1">Lengkapi data administrator.</p>
          </div>

          {/* Notifikasi Error/Success */}
          {message.text && (
            <div className={`mb-6 p-4 rounded-xl text-xs font-bold border ${
              message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border-red-500/20 text-red-500'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Fullname */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="text"
                  name="fullname"
                  required
                  onChange={handleChange}
                  placeholder="Budi Santoso"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="text"
                  name="username"
                  required
                  onChange={handleChange}
                  placeholder="admin_gudang"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="password"
                  name="password"
                  required
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Create Account</span>
                  <UserPlus size={20} className="group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}