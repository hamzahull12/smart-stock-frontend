import React from 'react';
import { ShieldCheck, ArrowRight, Package, BarChart3, Users, Zap, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-blue-500/30 font-sans">
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-500 w-8 h-8" />
            <span className="text-xl font-black tracking-tighter uppercase">SmartStock</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-[11px] font-black tracking-[0.2em] uppercase text-zinc-500">
              {[
                { name: 'Fitur', id: '#features' },
                { name: 'Statistik', id: '#stats' },
                { name: 'Tentang', id: '#about' }
              ].map((item) => (
                <a 
                  key={item.name}
                  href={item.id} 
                  className="relative group hover:text-white transition-colors duration-500"
                >
                  {item.name}
                  {/* Garis bawah animasi */}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-500 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          <Link 
            href="/login" 
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            Masuk ke Sistem
          </Link>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black tracking-[0.2em] uppercase mb-8">
            <Zap size={14} /> Next-Gen Inventory System
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight leading-[1.1]">
            Kelola Stok Barang <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Lebih Cerdas & Cepat.
            </span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            SmartStock membantu perusahaan Anda memantau inventaris secara real-time dengan teknologi cloud termutakhir.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full md:w-auto px-10 py-4 bg-white text-black font-extrabold rounded-2xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-white/5">
              Daftar Sekarang <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full md:w-auto px-10 py-4 bg-zinc-900 text-white font-bold rounded-2xl border border-white/10 hover:bg-zinc-800 transition-all">
              Lihat Demo
            </button>
          </div>

          {/* TRUSTED BY */}
          <div className="mt-24 opacity-30 grayscale">
            <p className="text-[10px] font-black tracking-[0.4em] mb-10 text-zinc-500 uppercase">Dipercaya oleh Industri Global</p>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20 items-center">
              <span className="text-xl md:text-2xl font-black italic">LOGIX</span>
              <span className="text-xl md:text-2xl font-black">WAREHOUSE.CO</span>
              <span className="text-xl md:text-2xl font-black tracking-tighter">SPLY-CHAIN</span>
              <span className="text-xl md:text-2xl font-black tracking-widest">NEXUS</span>
            </div>
          </div>
        </div>
      </section>

{/* 3. STATS SECTION (Lebih Soft) */}
      <section id="stats" className="py-20 border-y border-white/5 bg-zinc-900/10 transition-all duration-1000">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Perusahaan", val: "500+", color: "text-white" },
              { label: "Barang Terlacak", val: "1M+", color: "text-blue-500" },
              { label: "Uptime Server", val: "99.9%", color: "text-white" },
              { label: "Support Teknis", val: "24/7", color: "text-emerald-500" },
            ].map((item, i) => (
              <div key={i} className="group cursor-default">
                <h4 className={`${item.color} text-4xl md:text-5xl font-black tracking-tighter transition-transform duration-500 group-hover:scale-110`}>
                  {item.val}
                </h4>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2 opacity-70 group-hover:opacity-100 transition-opacity">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* 4. FEATURES SECTION (Lebih Soft & Elegant) */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Fitur Unggulan</h2>
            <div className="h-1.5 w-12 bg-blue-600 mx-auto rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Produk Item */}
            <div className="p-10 bg-zinc-900/30 border border-white/5 rounded-[3rem] hover:bg-zinc-900/60 hover:border-blue-500/30 transition-all duration-700 ease-in-out group">
              <div className="w-16 h-16 bg-zinc-950 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-blue-500/50 transition-all duration-700">
                <Package className="text-zinc-500 group-hover:text-blue-500 transition-colors duration-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:translate-x-1 transition-transform duration-500">Manajemen Produk</h3>
              <p className="text-zinc-500 leading-relaxed font-medium transition-colors duration-500 group-hover:text-zinc-400">
                Organisir ribuan produk dengan sistem kategori cerdas untuk pencarian instan.
              </p>
            </div>

            {/* Laporan Item */}
            <div className="p-10 bg-zinc-900/30 border border-white/5 rounded-[3rem] hover:bg-zinc-900/60 hover:border-emerald-500/30 transition-all duration-700 ease-in-out group">
              <div className="w-16 h-16 bg-zinc-950 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-emerald-500/50 transition-all duration-700">
                <BarChart3 className="text-zinc-500 group-hover:text-emerald-500 transition-colors duration-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:translate-x-1 transition-transform duration-500">Laporan Real-time</h3>
              <p className="text-zinc-500 leading-relaxed font-medium transition-colors duration-500 group-hover:text-zinc-400">
                Analisis pergerakan stok secara otomatis dengan data yang diperbarui setiap detik.
              </p>
            </div>

            {/* Keamanan Item */}
            <div className="p-10 bg-zinc-900/30 border border-white/5 rounded-[3rem] hover:bg-zinc-900/60 hover:border-purple-500/30 transition-all duration-700 ease-in-out group">
              <div className="w-16 h-16 bg-zinc-950 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-purple-500/50 transition-all duration-700">
                <Users className="text-zinc-500 group-hover:text-purple-500 transition-colors duration-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:translate-x-1 transition-transform duration-500">Otoritas Tim</h3>
              <p className="text-zinc-500 leading-relaxed font-medium transition-colors duration-500 group-hover:text-zinc-400">
                Sistem keamanan berlapis untuk mengatur hak akses Admin dan Staf gudang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-blue-700 via-blue-600 to-emerald-600 rounded-[3.5rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-black/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Mulai Transformasi Digital <br className="hidden md:block"/> Gudang Anda Sekarang.</h2>
            <p className="text-blue-50 text-lg mb-12 max-w-2xl mx-auto font-medium opacity-90">
              Bergabunglah dengan ratusan bisnis yang telah mengefisiensi operasional stok mereka.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm font-bold text-white/90">
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-300"/> Setup Instan</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-300"/> Bebas Biaya Server</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-300"/> Cloud Backup</div>
            </div>
            <Link href="/register" className="inline-flex items-center gap-3 px-12 py-5 bg-white text-blue-700 font-black rounded-2xl hover:bg-zinc-100 transition-all shadow-2xl active:scale-95 text-lg">
              DAFTAR GRATIS <ArrowRight size={22} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section id="about" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black tracking-widest uppercase">
              Our Vision
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Misi Kami Adalah <br />
              <span className="text-zinc-500">Menyederhanakan Logistik.</span>
            </h2>
            <p className="text-zinc-500 leading-relaxed text-lg font-medium">
              Lahir dari kebutuhan industri yang bergerak cepat, SmartStock dirancang untuk menghilangkan hambatan manual dalam pengelolaan inventaris. Kami percaya bahwa setiap detik di gudang sangatlah berharga.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-zinc-900/30 rounded-3xl border border-white/5">
                <h5 className="text-white font-bold mb-2 text-sm uppercase">Akurasi Data</h5>
                <p className="text-zinc-500 text-xs leading-relaxed">Kehilangan stok berkurang hingga 95% dengan sistem tracking otomatis kami.</p>
              </div>
              <div className="p-6 bg-zinc-900/30 rounded-3xl border border-white/5">
                <h5 className="text-white font-bold mb-2 text-sm uppercase">Keamanan</h5>
                <p className="text-zinc-500 text-xs leading-relaxed">Enkripsi tingkat bank untuk memastikan data inventaris Anda tetap aman.</p>
              </div>
            </div>
          </div>
          
          {/* Decorative Image/Box */}
          <div className="flex-1 w-full aspect-square bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-[4rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck size={120} className="text-blue-500/20 group-hover:scale-110 group-hover:text-blue-500/40 transition-all duration-1000" />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#09090b_100%)]"></div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="py-12 text-center border-t border-white/5 text-zinc-600 text-[10px] font-black tracking-[0.4em] uppercase">
        <p>&copy; 2026 SmartStock System v4.0. Global Infrastructure.</p>
      </footer>

    </div>
  );
}