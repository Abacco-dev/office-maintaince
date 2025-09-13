import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import ExpensesPage from './pages/ExpensesPage';
import VendorsPage from './pages/VendorsPage';
import SubscriptionManager from './features/SubscriptionManager/SubscriptionManager';

function App() {
  return (
    <BrowserRouter>
      {/* ✅ Navbar is always visible */}
      <Routes>
        <Route path="/" element={<Dashboard />} />                     {/* ✅ Homepage */}
        <Route path="/expenses" element={<ExpensesPage />} />       {/* ✅ Expense Tracker */}
        <Route path="/vendors" element={<VendorsPage />} />         {/* ✅ Vendor Management */}
        <Route path="/subscriptions" element={<SubscriptionManager />} />  {/* ✅ Subscription Manager */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
