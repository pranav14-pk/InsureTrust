import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LoginPage from './pages/Login';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          {}
         
          <Route path="/login" element={<LoginPage />} />
         
        </Routes>
      </div>
    </Router>
  );
}

export default App;