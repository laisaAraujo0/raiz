import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import MapView from './pages/MapView';
import Complaints from './pages/Complaints';
import Profile from './pages/Profile';
import About from './pages/About';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'map':
        return <MapView />;
      case 'complaints':
        return <Complaints />;
      case 'profile':
        return <Profile />;
      case 'about':
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
