import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Positions from './components/Positions';
import PositionKanban from './pages/PositionKanban';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/positions" element={<Positions />} />
          <Route path="/positions/:id" element={<PositionKanban />} />
          <Route path="/" element={<Navigate to="/positions" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
