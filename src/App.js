import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CardsList from './components/CardsList';
import CardDetail from './components/CardDetail';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<CardsList />} />
        <Route path="/card/:id" element={<CardDetail />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
