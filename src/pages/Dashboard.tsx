import { 
  Droplets, 
  TrendingUp, 
  AlertTriangle, 
  ChevronRight,
  Plus,
  Minus,
  Navigation
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Dashboard() {
  return (
    <div className="flex flex-col md:flex-row h-full overflow-hidden">
      {/* Center GIS Panel */}
      <section className="flex-1 relative flex flex-col border-r border-primary/10 h-[50vh] md:h-full">
        <div className="flex-1 relative bg-slate-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0" 
              alt="Satellite view" 
              className="w-full h-full object-cover opacity-60 grayscale-[0.3]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-red-500/30 mix-blend-overlay"></div>
          </div>

          {/* Floating GIS Controls */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <div className="bg-slate-800 p-1 rounded-lg shadow-xl flex flex-col gap-1 border border-primary/10">
              <button className="p-2 hover:bg-primary/20 rounded text-slate-300"><Plus size={18} /></button>
              <button className="p-2 hover:bg-primary/20 rounded text-slate-300"><Minus size={18} /></button>
            </div>
            <div className="bg-slate-800 p-1 rounded-lg shadow-xl border border-primary/10">
              <button className="p-2 hover:bg-primary/20 rounded text-primary"><Navigation size={18} /></button>
            </div>
          </div>

          {/* Layer Toggles */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 bg-slate-800/90 backdrop-blur-md p-1.5 rounded-full shadow-2xl border border-primary/20 flex items-center gap-1">
            <button className="px-6 py-2 rounded-full text-sm font-semibold transition-all bg-primary text-background-dark shadow-sm">
              Mapa de Vigor (NDVI)
            </button>
            <button className="px-6 py-2 rounded-full text-sm font-medium transition-all text-slate-300 hover:bg-primary/10">
              Vista Satelital
            </button>
          </div>

          {/* GIS Legend */}
          <div className="absolute bottom-6 right-6 z-10 bg-slate-800/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-primary/10 w-48 hidden md:block">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Índice NDVI</p>
            <div className="h-2 w-full rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 mb-2"></div>
            <div className="flex justify-between text-[10px] font-medium text-slate-500">
              <span>0.0 (Bajo)</span>
              <span>1.0 (Alto)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Insights Panel */}
      <section className="md:w-2/5 bg-background-dark p-6 overflow-y-auto space-y-6 h-[50vh] md:h-full">
        <h2 className="text-lg font-bold text-slate-100">Field Insights</h2>
        
        {/* Widget 1: Status Alert */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-primary/10 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-100">Lote 3: Trigo</h3>
              <p className="text-sm text-slate-500">Actualizado hace 2 horas</p>
            </div>
            <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Prioridad</span>
          </div>
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex gap-4 items-center">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
              <Droplets className="text-white" size={20} />
            </div>
            <div>
              <p className="font-semibold text-red-400 text-sm">Estrés Hídrico Detectado</p>
              <p className="text-xs text-slate-400">Cuadrante sur (A4-A6) con reducción del 15% en evapotranspiración.</p>
            </div>
          </div>
        </div>

        {/* Widget 2: Chart */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-primary/10 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-100 text-sm">Evolución NDVI</h3>
            <select className="bg-transparent border-none text-xs font-semibold text-primary p-0 pr-6 focus:ring-0">
              <option>Últimos 3 Meses</option>
              <option>Últimos 6 Meses</option>
            </select>
          </div>
          <div className="h-32 flex items-end justify-between gap-2">
            {[40, 45, 55, 70, 65, 85, 60, 55].map((h, i) => (
              <div 
                key={i}
                className={cn(
                  "flex-1 transition-all rounded-t-sm",
                  i === 5 ? "bg-primary" : "bg-primary/20 hover:bg-primary/40"
                )}
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
            <span>OCT</span>
            <span>NOV</span>
            <span>DIC</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-primary/10">
            <p className="text-xs text-slate-500 mb-1">Área Total</p>
            <p className="text-xl font-bold">142.5 <span className="text-xs font-normal">ha</span></p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-primary/10">
            <p className="text-xs text-slate-500 mb-1">Vigor Prom.</p>
            <p className="text-xl font-bold">0.78 <span className="text-xs font-normal">NDVI</span></p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-4">
          <button className="w-full bg-primary text-background-dark font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/20">
            <TrendingUp size={20} className="font-bold" />
            Generar Prescripción Variable
          </button>
          <p className="text-center text-[11px] text-slate-500 mt-4 leading-relaxed">
            Prescripciones basadas en el último paso satelital: 14 de Ene, 2024. 
            Precisión +/- 5%.
          </p>
        </div>
      </section>
    </div>
  );
}
