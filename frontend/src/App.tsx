import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { Dashboard } from './pages/Dashboard';
import { AssetsLiabilities } from './pages/AssetsLiabilities';
import { Stocks } from './pages/Stocks';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="assets-liabilities" element={<AssetsLiabilities />} />
          <Route path="stocks" element={<Stocks />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
