import { useState } from 'react';
import MapView from './components/MapView';
import SearchPanel from './components/SearchPanel';
import ResultsPanel from './components/ResultsPanel';

export default function App() {
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Left sidebar */}
      <div className="w-80 flex flex-col bg-gray-900 text-white p-4 gap-4 overflow-y-auto">
        <h1 className="text-2xl font-bold text-green-400">PropFlow 🏠</h1>
        <SearchPanel 
          onResult={setSearchResult} 
          setLoading={setLoading}
        />
        {loading && <p className="text-gray-400">Analysing neighbourhood...</p>}
        {searchResult && (
          <ResultsPanel 
            data={searchResult}
            onSelectProperty={setSelectedProperty}
          />
        )}
      </div>

      {/* Main map */}
      <div className="flex-1">
        <MapView 
          data={searchResult}
          onSelectProperty={setSelectedProperty}
        />
      </div>
    </div>
  );
}
