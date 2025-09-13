import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        Office Maintenance CRM Dashboard
      </h1>

      {/* Navbar inside Dashboard */}
      <Navbar />

      {/* Example Dashboard Content */}
      <div className="mt-8 p-4 bg-white rounded shadow">
        <p className="text-gray-700">
          Welcome! Use the navigation above to manage expenses, subscriptions, and vendors.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
