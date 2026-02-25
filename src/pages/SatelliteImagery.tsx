import { 
  Calendar, 
  ChevronLeft, 
  Layers, 
  Cloud, 
  Maximize2, 
  ChevronRight,
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const CAPTURES = [
  {
    date: "08 Ene, 2024",
    type: "RGB",
    cloud: "3%",
    resolution: "10m/px",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0",
    grayscale: true
  },
  {
    date: "02 Ene, 2024",
    type: "NDVI",
    cloud: "12%",
    resolution: "10m/px",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0"
  },
  {
    date: "28 Dic, 2023",
    type: "GNDVI",
    cloud: "88%",
    resolution: "10m/px",
    blocked: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0"
  },
  {
    date: "22 Dic, 2023",
    type: "NDVI",
    cloud: "0%",
    resolution: "10m/px",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0",
    grayscale: true
  }
];

export default function SatelliteImagery() {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-2 -ml-2 rounded-full hover:bg-white/5 md:hidden">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Imágenes Satelitales</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <Calendar size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-background-dark text-xs font-bold whitespace-nowrap">
          <Layers size={14} />
          Lote 3: Trigo
        </div>
        <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-dark text-slate-300 text-xs font-medium whitespace-nowrap border border-primary/10">
          NDVI
          <ChevronRight size={14} className="rotate-90" />
        </div>
        <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-dark text-slate-300 text-xs font-medium whitespace-nowrap border border-primary/10">
          Nubes &lt; 10%
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Captura más reciente</h2>
          <span className="text-xs text-primary font-medium">14 Ene, 2024</span>
        </div>
        
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/5 group cursor-pointer">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0" 
            alt="Recent Satellite NDVI" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-lg">Índice NDVI</p>
              <p className="text-white/70 text-xs">Vigor Vegetativo: Alto (0.78)</p>
            </div>
            <div className="bg-primary px-3 py-1 rounded-full text-[10px] font-black text-background-dark">
              SENTINEL-2
            </div>
          </div>
          <div className="absolute top-4 right-4 flex flex-col items-center bg-black/40 ios-blur px-2 py-3 rounded-lg border border-white/10 gap-1">
            <div className="w-1.5 h-16 rounded-full bg-gradient-to-t from-red-500 via-yellow-400 to-green-500"></div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Historial de Capturas</h2>
        <div className="grid grid-cols-1 gap-4">
          {CAPTURES.map((cap, i) => (
            <div 
              key={i}
              className={cn(
                "bg-surface-dark rounded-2xl p-4 flex gap-4 border border-white/5 shadow-sm hover:border-primary/20 transition-all cursor-pointer",
                cap.blocked && "opacity-60"
              )}
            >
              <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-white/10 relative">
                <img 
                  src={cap.image} 
                  alt="Sat preview" 
                  className={cn(
                    "w-full h-full object-cover",
                    cap.grayscale && "grayscale brightness-75",
                    cap.blocked && "blur-sm"
                  )}
                />
                {cap.blocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <Cloud className="text-white" size={24} />
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-white">{cap.date}</p>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded uppercase font-bold",
                      cap.type === 'NDVI' ? "bg-primary/10 text-primary" : "bg-white/5 text-slate-500"
                    )}>
                      {cap.type}
                    </span>
                  </div>
                  <div className={cn(
                    "flex items-center gap-3 mt-1",
                    cap.blocked ? "text-red-400" : "text-slate-500"
                  )}>
                    <div className="flex items-center gap-1">
                      <Cloud size={14} />
                      <span className="text-xs font-medium">{cap.cloud}</span>
                    </div>
                    {!cap.blocked && (
                      <div className="flex items-center gap-1">
                        <Maximize2 size={14} />
                        <span className="text-xs font-medium">{cap.resolution}</span>
                      </div>
                    )}
                    {cap.blocked && <span className="text-[10px] font-bold italic">Obstrucción alta</span>}
                  </div>
                </div>
                <button className={cn(
                  "text-xs font-bold flex items-center gap-1",
                  cap.blocked ? "text-slate-400" : "text-primary"
                )}>
                  {cap.blocked ? "No disponible" : "Ver detalles"} 
                  {!cap.blocked && <ChevronRight size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
