import React, { useState, useMemo } from 'react';
import { Search, MapPin, Activity, CheckCircle2, Phone } from 'lucide-react';

interface Clinic {
  id: string;
  name: string;
  location: string;
  services: string[];
  distance: string;
  isAccredited: boolean;
  contact: string;
}

const MOCK_CLINICS: Clinic[] = [
  { id: '1', name: 'Nairobi Central Hospital', location: 'CBD, Nairobi', services: ['Dental', 'Maternity', 'Outpatient'], distance: '1.2 km', isAccredited: true, contact: '+254 700 000 001' },
  { id: '2', name: 'Avenue Healthcare', location: 'Parklands', services: ['Dialysis', 'Outpatient', 'Laboratory'], distance: '3.5 km', isAccredited: true, contact: '+254 700 000 002' },
  { id: '3', name: 'Unity Medical Center', location: 'Westlands', services: ['Maternity', 'Pharmacy'], distance: '4.1 km', isAccredited: true, contact: '+254 700 000 003' },
  { id: '4', name: 'St. Marys Mission', location: 'Langata', services: ['Surgery', 'Outpatient', 'Dental'], distance: '8.4 km', isAccredited: true, contact: '+254 700 000 004' },
];

export default function AfyaMkononiApp() {
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState('All');

  const services = ['All', 'Dental', 'Maternity', 'Outpatient', 'Dialysis', 'Surgery'];

  const filteredClinics = useMemo(() => {
    return MOCK_CLINICS.filter(clinic => {
      const matchesSearch = clinic.name.toLowerCase().includes(search.toLowerCase()) || 
                            clinic.location.toLowerCase().includes(search.toLowerCase());
      const matchesService = selectedService === 'All' || clinic.services.includes(selectedService);
      return matchesSearch && matchesService;
    });
  }, [search, selectedService]);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 font-sans pb-10">
      <header className="bg-blue-600 p-6 text-white rounded-b-3xl shadow-lg mb-6">
        <h1 className="text-2xl font-bold mb-2">Afya Mkononi</h1>
        <p className="text-blue-100 text-sm">Find NHIF Accredited Clinics Near You</p>
      </header>

      <main className="px-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400 size-5" />
          <input 
            type="text" 
            placeholder="Search clinic or location..."
            className="w-full p-3 pl-10 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex overflow-x-auto gap-2 py-2 no-scrollbar">
          {services.map(service => (
            <button
              key={service}
              onClick={() => setSelectedService(service)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${selectedService === service ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 shadow-sm hover:bg-slate-100'}`}
            >
              {service}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="font-semibold text-slate-800">Nearby Facilities ({filteredClinics.length})</h2>
          {filteredClinics.map(clinic => (
            <div key={clinic.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-900">{clinic.name}</h3>
                {clinic.isAccredited && (
                  <span className="flex items-center gap-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                    <CheckCircle2 size={12} /> NHIF ACCREDITED
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin size={16} />
                <span>{clinic.location} • {clinic.distance}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {clinic.services.map(s => (
                  <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{s}</span>
                ))}
              </div>
              <div className="pt-2 flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 text-sm">
                  <Activity size={16} /> View Services
                </button>
                <a href={`tel:${clinic.contact}`} className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
                  <Phone size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
