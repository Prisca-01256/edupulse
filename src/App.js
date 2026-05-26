import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Modules from './pages/Modules';
import Lectures from './pages/Lectures';
import Coursework from './pages/Coursework';
import Examinations from './pages/Examinations';
import FinancialStatus from './pages/FinancialStatus';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/lectures" element={<Lectures />} />
          <Route path="/coursework" element={<Coursework />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="/financialStatus" element={<FinancialStatus />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;