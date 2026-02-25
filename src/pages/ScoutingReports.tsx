import { 
  ChevronLeft, 
  Plus, 
  Search, 
  MapPin, 
  User, 
  ChevronRight,
  Edit3,
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const REPORTS = [
  {
    id: 1,
    type: "Alerta",
    typeColor: "text-red-500 bg-red-500/10",
    date: "Hoy, 10:24 AM",
    title: "Detección de Spodoptera",
    description: "Se observa presencia de larvas en el cuadrante NE. Incidencia del 15%. Se recomienda aplicación.",
    location: "Lote 3 - Trigo",
    author: "Ing. Martin G.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8O-aFD7R-aqlo1NeuCgkS2kQVt2uYk6R0s6rQ17V2DnKFsj3k4isVl6576HNT9uTsUhZrCosOUwMZqMp68s0te_PswTKqk7bQaazw4wz2L24D49Ke4o2TIhEMudn8vRgaeHocMHwWCtQsPC0nkqQrOULOV7jU602amKxICrkUNP9ba-r0rzQsK4kTLNdhDvuiRaakkXBgEulYJr0zBw_boP9Ag_4dKQxzcwUzyRwHgINe3vISNdlX306uz6Dw68KSOh0tt2RU8yo",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjgbsAosWBq24X6JlmcCD8mTT5nXV7kuXxAaUOtYs0lI2kpGbM7Veu6ZKP8xIc92pnkJWBGyhkSqnNQZksgmCWMFFYrGD-vE7hH9Ea7gdv1qUxT6H1G1AeTAYFTO5M1Mmf3BRfm9N0zo09HDH-JSFcP222mV8zDI77KwY0OQI1RwDfcg9Eqp8Uuhj6dsm3zEetZy_eqYPpNdf87wOQq8m_e9hiBNV4zdEAPNYHv98p8cP2H2r5eOlVtm3fXMTFJETC5WBrNbjYv6U"
    ],
    extraImages: 1
  },
  {
    id: 2,
    type: "Seguimiento",
    typeColor: "text-primary bg-primary/10",
    date: "Ayer, 16:45 PM",
    title: "Estado de Emergencia",
    description: "Emergencia uniforme en el 90% del lote. Sin presencia de malezas de importancia.",
    location: "Lote 12 - Girasol",
    author: "Lucas R.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASpahyRjGrIIuVx7URooAoPg8p2sPr295nUDQeaoXYOgCvgQUWQw_Wp3HFwB9RdUiarZLBtzePyqxiSX74L0t_yJRHPCt2EsE-DSnN8Iy_tdKLhh_VpKL6HRVba5iKT0HYVDZvEYcWXEMxvkUOCkHNYLbTckD25UsUduIcxO-IiUNdbAk6RJ0TVhJKy4tV2ikhWMhvfMYAE_flQv3Vzb1M7VjalcHe4CyDTlzZ2OX76Y_8gNhSIfWscVTB86MTnpbq044XaFCsxy0"
    ]
  },
  {
    id: 3,
    type: "Advertencia",
    typeColor: "text-amber-500 bg-amber-500/10",
    date: "14 Ene, 2024",
    title: "Estrés Hídrico Leve",
    description: "Se detecta marchitamiento temporario en zonas de loma. Ajustar frecuencia de riego.",
    location: "Lote 5",
    author: "Ing. Martin G.",
    images: []
  }
];

export default function ScoutingReports() {
  return (
    <div className="bg-slate-50 dark:bg-background-dark min-h-full">
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-background-dark/80 ios-blur border-b border-slate-200 dark:border-white/5">
        <div className="px-4 pt-4 md:pt-8 pb-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button className="text-primary flex items-center gap-1 hover:opacity-80 transition-opacity">
              <ChevronLeft size={20} />
              <span className="font-medium text-lg">Atrás</span>
            </button>
            <button className="bg-primary text-background-dark w-8 h-8 rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              <Plus size={20} strokeWidth={3} />
            </button>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Reportes de Recorrida</h1>
        </div>
        
        <div className="px-4 pb-4 space-y-3 max-w-4xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar reportes..." 
              className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button className="bg-primary text-background-dark px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap">Todos</button>
            <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Lote 3 - Trigo</button>
            <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Lote 12 - Girasol</button>
            <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Lote 5</button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-4 max-w-4xl mx-auto">
        {REPORTS.map((report) => (
          <div 
            key={report.id}
            className="bg-white dark:bg-slate-800/40 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden active:scale-[0.98] transition-all hover:border-primary/20 cursor-pointer"
          >
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                  report.typeColor
                )}>
                  {report.type}
                </span>
                <span className="text-xs text-slate-400">{report.date}</span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{report.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">{report.description}</p>
              
              <div className="flex items-center gap-4 py-3 border-y border-slate-50 dark:border-white/5 mb-3">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{report.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-slate-400" />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{report.author}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {report.images.map((img, i) => (
                    <img 
                      key={i}
                      src={img} 
                      alt="Symptom" 
                      className="w-8 h-8 rounded-lg border-2 border-white dark:border-slate-800 object-cover"
                    />
                  ))}
                  {report.extraImages && (
                    <div className="w-8 h-8 rounded-lg border-2 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400">
                      +{report.extraImages}
                    </div>
                  )}
                  {report.images.length === 0 && (
                    <div className="w-8 h-8 rounded-lg border-2 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-300">
                      <Info size={16} />
                    </div>
                  )}
                </div>
                <button className="text-primary font-bold text-sm flex items-center gap-1">
                  Ver Detalle <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-background-dark rounded-full shadow-2xl flex items-center justify-center z-50 active:scale-90 transition-transform md:hidden">
        <Edit3 size={24} strokeWidth={2.5} />
      </button>
    </div>
  );
}
