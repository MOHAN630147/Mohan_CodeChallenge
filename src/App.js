import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PlayerList from './pages/PlayerList';
import PlayerForm from './pages/PlayerForm';
import UpdateList from './pages/UpdateList';
import DeleteList from './pages/DeleteList';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div className="container-fluid p-0">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/list" element={<PlayerList />} />
          <Route path="/add" element={<PlayerForm />} />
          <Route path="/edit/:id" element={<PlayerForm />} />
          <Route path="/update-list" element={<UpdateList />} />
          <Route path="/delete-list" element={<DeleteList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
