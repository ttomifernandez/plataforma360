import { 
  Plus, 
  Search, 
  MapPin, 
  Calendar, 
  Maximize2,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FIELDS = [
  {
    id: 1,
    name: "Lote 1: Soja",
    location: "Pampa Húmeda, Sector Norte",
    status: "Salud Óptima",
    statusColor: "bg-primary",
    ndvi: 0.82,
    area: "124.5 ha",
    date: "15 Oct",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0"
  },
  {
    id: 3,
    name: "Lote 3: Trigo",
    location: "Cañada de Gómez",
    status: "Estrés Hídrico",
    statusColor: "bg-red-500",
    ndvi: 0.54,
    area: "82.0 ha",
    date: "Feb",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0"
  },
  {
    id: 7,
    name: "Lote 7: Maíz",
    location: "Pergamino Este",
    status: "En Desarrollo",
    statusColor: "bg-yellow-500",
    ndvi: 0.68,
    area: "210.3 ha",
    date: "Mar",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxPjEDexNprn8FKELjZey_pknwkU_1txwTOTXfoflc9PYl3y0kR9i2nmjxrJYXjAYZXSweYCGxZR8AMr7XWCBZu1AO-k643pXyIgnLKUFtHlHMH-UxCjYV9dQLAVFmRqa8QjaDKKCrVOODrnQZXTRQ2_0ZNqYOkx1ejwQ792R9l8ySrURH0MgPD4WoNeqvnBnwvcC4GxlcUmHo8_-AOVyImrN_vxLpKAZjd-18ATEP9_BjcTjdBSREb-qGQyIn3ZKK_GlC83VJy0"
  }
];

export default function MyFields() {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Mis Lotes</h1>
        <Link 
          to="/add-field"
          className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
        >
          <Plus size={24} strokeWidth={3} />
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Buscar lote..." 
          className="w-full bg-slate-800/50 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/30 transition-all outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FIELDS.map((field) => (
          <div 
            key={field.id}
            className="bg-slate-800/40 rounded-2xl overflow-hidden border border-primary/5 shadow-sm hover:border-primary/20 transition-all group cursor-pointer"
          >
            <div className="relative h-40 w-full overflow-hidden">
              <img 
                src={field.image} 
                alt={field.name}
                className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-3 left-4">
                <span className={`${field.statusColor} text-background-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase`}>
                  {field.status}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{field.name}</h2>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {field.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-xl font-bold",
                    field.ndvi > 0.7 ? "text-primary" : field.ndvi > 0.6 ? "text-yellow-500" : "text-red-400"
                  )}>
                    {field.ndvi}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">NDVI</p>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-slate-700/50">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Maximize2 size={16} className="text-slate-500" />
                  <span className="text-sm font-medium">{field.area}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Calendar size={16} className="text-slate-500" />
                  <span className="text-sm font-medium">{field.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link 
        to="/add-field"
        className="fixed bottom-24 right-6 md:right-12 w-14 h-14 bg-primary text-background-dark rounded-full shadow-2xl flex items-center justify-center z-40 active:scale-90 transition-transform md:hidden"
      >
        <Plus size={32} strokeWidth={3} />
      </Link>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
