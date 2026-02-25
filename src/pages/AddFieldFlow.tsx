import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Search, 
  Navigation, 
  Plus, 
  Minus, 
  Layers, 
  Pentagon, 
  UploadCloud,
  CheckCircle2,
  TrendingUp,
  Radio,
  Calendar,
  Maximize2,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function AddFieldFlow() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => setStep(s => Math.min(s + 1, 3));
  const handleBack = () => {
    if (step === 1) navigate(-1);
    else setStep(s => s - 1);
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto border-x border-primary/10 bg-background-dark">
      {/* Header */}
      <header className="z-20 bg-background-dark/90 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center p-4 justify-between">
          <button 
            onClick={handleBack}
            className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/20 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold leading-tight flex-1 text-center">Añadir Lote</h1>
          <div className="size-10"></div>
        </div>

        {/* Progress Bar Section */}
        <div className="flex flex-col gap-2 px-4 pb-4">
          <div className="flex justify-between items-center">
            <p className="text-white text-sm font-semibold uppercase tracking-wider">
              {step}. {step === 1 ? 'Ubicación' : step === 2 ? 'Detalles del Lote' : '¡Todo listo!'}
            </p>
            <p className="text-primary/70 text-xs font-medium">Paso {step} de 3</p>
          </div>
          <div className="h-1.5 w-full rounded-full bg-primary/20">
            <div 
              className="h-full rounded-full bg-primary transition-all duration-500" 
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
          {step < 3 && (
            <p className="text-primary/60 text-xs italic">
              Siguiente: {step === 1 ? 'Detalles del cultivo' : 'Confirmación'}
            </p>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-1 w-full overflow-hidden flex flex-col">
        {step === 1 && (
          <div className="relative flex-1 w-full overflow-hidden bg-slate-800">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMVqc2p5csipn-eiemGLo5vIo2E2TtygEBxm4HPXJDGjXsFa62HeSYRfWnpGI7zSW_jSDHppBCBfU61D64gD6MFYTmhBTnMPPPYK5xXl2u53O5dcwmJEiB8XL-x8j9CXi1SnDL5kzuRolmUYpw1t5OwRKPyK1fsiYJS9xN7qEkQEtZdnQkx41nobNbRGatEwtHBfW3o11Wb6HPnyZSw5Tw9G5Fn7D7Ytokh6W650BnaXY8HhaS6Cu9VAvoxaOaevLjOFwIx5MsWgI" 
              alt="Map view" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            
            <div className="absolute top-4 left-4 right-4 z-10">
              <div className="flex w-full items-stretch rounded-xl h-12 shadow-2xl bg-background-dark border border-primary/20 overflow-hidden">
                <div className="flex items-center justify-center pl-4 text-primary/50">
                  <Search size={20} />
                </div>
                <input 
                  className="flex w-full border-none bg-transparent focus:ring-0 text-white placeholder:text-primary/40 px-3 text-sm outline-none" 
                  placeholder="Buscar por dirección o coordenadas..."
                />
                <button className="flex items-center justify-center px-3 text-primary">
                  <Navigation size={20} />
                </button>
              </div>
            </div>

            <div className="absolute right-4 top-20 flex flex-col gap-2 z-10">
              <div className="flex flex-col rounded-lg bg-background-dark shadow-lg border border-primary/20">
                <button className="p-2 border-b border-primary/10 hover:text-primary"><Plus size={20} /></button>
                <button className="p-2 hover:text-primary"><Minus size={20} /></button>
              </div>
              <button className="p-2 rounded-lg bg-background-dark shadow-lg border border-primary/20 hover:text-primary">
                <Layers size={20} />
              </button>
            </div>

            <div className="absolute bottom-8 left-4 right-4 z-10 flex flex-col gap-3 items-center">
              <div className="flex gap-3 w-full max-w-md">
                <button 
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-background-dark h-14 rounded-xl font-bold shadow-xl transition-transform active:scale-95"
                >
                  <Pentagon size={20} />
                  <span>Dibujar Polígono</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-background-dark border border-primary/30 text-white h-14 rounded-xl font-semibold shadow-xl transition-transform active:scale-95">
                  <UploadCloud size={20} />
                  <span>Cargar .SHP</span>
                </button>
              </div>
              <div className="bg-background-dark/80 backdrop-blur-sm text-primary text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full border border-primary/30">
                Pulsa en el mapa para empezar a dibujar
              </div>
            </div>

            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
              <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-800 border border-primary/20">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC06SEZwkupdbpqzECMgL1Ws_oFZvfhMXUL1uk-7di0CN62Nh7oVH5G457vKB6ISMNyEk6_myF1rDFbURuIbkGm-2o9htf3_OC5CNwAZ7SijUXnOugS1oGEEONXeisWO8xOU_OFaLoJm2GKMF2rxnasdNsLjmLgh5JdkYiGC8B33XAMt4Hq8k5eni0rZQVMcD1bqcU9X2JUKsmuT8bNX1C5-OeqLnJGCGIGBRXO5TCYaT2YS5o-7PH-cCBScJaI7gGsP41xI_ozksg" 
                alt="Field preview" 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary/20 border-2 border-primary w-32 h-24 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <span className="text-xs font-bold text-white drop-shadow-md">Polígono Detectado</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-300">Nombre del Lote</label>
                <input 
                  className="w-full bg-primary/5 border border-primary/30 rounded-lg p-4 text-base focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-500" 
                  placeholder="Ej. Lote Norte - Sección A"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-300">Tipo de Cultivo</label>
                <select className="w-full appearance-none bg-primary/5 border border-primary/30 rounded-lg p-4 text-base focus:ring-2 focus:ring-primary outline-none transition-all">
                  <option disabled selected value="">Selecciona un cultivo</option>
                  <option value="soja">Soja</option>
                  <option value="maiz">Maíz</option>
                  <option value="trigo">Trigo</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-300">Fecha de Siembra</label>
                  <input className="w-full bg-primary/5 border border-primary/30 rounded-lg p-4 text-base focus:ring-2 focus:ring-primary outline-none transition-all" type="date" />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-300">Hectáreas Totales</label>
                  <div className="w-full bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
                    <span className="text-base font-bold text-primary">42.5</span>
                    <span className="text-xs font-medium text-slate-500">ha</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-dark border-t border-primary/10 flex gap-4 max-w-md mx-auto">
              <button 
                onClick={handleBack}
                className="flex-1 py-4 border border-primary/30 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                Anterior
              </button>
              <button 
                onClick={handleNext}
                className="flex-[2] py-4 bg-primary text-background-dark rounded-lg font-bold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                Siguiente Paso
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col p-6 overflow-y-auto">
            <div className="flex flex-col items-center gap-4 mb-8 mt-4">
              <div className="flex items-center justify-center size-20 rounded-full bg-primary/10 border-2 border-primary/20">
                <CheckCircle2 className="text-primary" size={48} />
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-white text-2xl font-bold leading-tight tracking-tight text-center">¡Todo listo!</p>
                <p className="text-slate-400 text-sm font-normal leading-relaxed text-center px-4">
                  El lote ha sido configurado correctamente. Revisa los detalles finales antes de activar el monitoreo satelital.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-xl overflow-hidden mb-6">
              <div className="h-40 w-full relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpgdMgb5q7JnQ1zzIWnpBR3dtpxtvErLx-KoPnVK2TvYrvAOtTlYDHSFUOogRjzeHkyLJ2RQkQUP7nCQrrTLu6oJY8_1AUCxJjMLZ99wGtcBoOwumOBUgJfaZtB2obiJX0V32epobsyEkRwlBLY92Rgn3rfsS_8KL9vNlVAvJ_Gz_0gKsLBrwDS79Zm9hdIsFCAKdUfymVr4ow9Ezc4WuahZMPJKaUF_Y8oe3Ogs9Dt33E_zG5ad00pitWsRJWpPMKQ8N13nlnhZM" 
                  alt="Field boundary" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="border-2 border-primary w-24 h-24 rotate-12 bg-primary/10"></div>
                </div>
                <div className="absolute bottom-3 left-3 bg-background-dark/80 backdrop-blur-md px-3 py-1 rounded-full border border-primary/20 flex items-center gap-2">
                  <MapPin size={12} className="text-primary" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Sector Norte - Lote 04</span>
                </div>
              </div>
              <div className="p-4 grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Cultivo</span>
                  <p className="text-white font-semibold">Soja de Primera</p>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Superficie</span>
                  <p className="text-white font-semibold">142.5 Ha</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Siembra</span>
                  <p className="text-white font-semibold">15 Nov 2023</p>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Suelo</span>
                  <p className="text-white font-semibold">Franco Arcilloso</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-800 mb-8">
              <Radio className="text-primary" size={24} />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-bold text-white">Monitoreo Satelital Activo</p>
                <p className="text-xs text-slate-400">Recibirás actualizaciones del índice NDVI cada 5 días automáticamente.</p>
              </div>
            </div>

            <div className="mt-auto space-y-3">
              <button 
                onClick={() => navigate('/fields')}
                className="w-full bg-primary text-background-dark font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
              >
                <span>Guardar y Ver Monitoreo</span>
                <TrendingUp size={20} />
              </button>
              <button 
                onClick={() => setStep(2)}
                className="w-full text-slate-400 font-medium py-3 text-sm"
              >
                Editar detalles
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
