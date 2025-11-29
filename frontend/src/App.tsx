import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import PositionKanban from './pages/PositionKanban';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/positions/:id" element={<PositionKanban />} />
          <Route path="/" element={<Navigate to="/positions/1" replace />} />
          {/* Redirecting to /positions/1 for demo purposes since we don't have a home page yet */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
