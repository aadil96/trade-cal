import React, { useState } from 'react';
import Header from './components/Header';
import CandlestickCalculator from './components/CandlestickCalculator';

function App() {
  const [currentPage, setCurrentPage] = useState('calculator');

  const renderPage = () => {
    switch (currentPage) {
      case 'calculator':
        return <CandlestickCalculator />;
      case 'analysis':
        return (
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Market Analysis</h2>
              <p className="text-gray-300">Coming soon...</p>
            </div>
          </div>
        );
      case 'patterns':
        return (
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Pattern Library</h2>
              <p className="text-gray-300">Coming soon...</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Settings</h2>
              <p className="text-gray-300">Coming soon...</p>
            </div>
          </div>
        );
      default:
        return <CandlestickCalculator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;