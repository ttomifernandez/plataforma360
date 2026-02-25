import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MyFields from './pages/MyFields';
import SatelliteImagery from './pages/SatelliteImagery';
import ScoutingReports from './pages/ScoutingReports';
import AddFieldFlow from './pages/AddFieldFlow';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/fields" element={<MyFields />} />
          <Route path="/satellite" element={<SatelliteImagery />} />
          <Route path="/reports" element={<ScoutingReports />} />
          <Route path="/add-field" element={<AddFieldFlow />} />
          <Route path="/settings" element={<div className="p-8"><h1 className="text-2xl font-bold">Configuración</h1><p className="text-slate-400 mt-4">Ajustes de cuenta y preferencias.</p></div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
