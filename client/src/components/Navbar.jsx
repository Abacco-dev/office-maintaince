import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../index.css'
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold">
          Office Maintenance CRMs
        </div>

        <div className="md:flex space-x-6">
          <Link to="/" className="hover:text-gray-300">Dashboard</Link>
          <Link to="/expenses" className="hover:text-gray-300">Expenses</Link>
          <Link to="/subscriptions" className="hover:text-gray-300">Subscriptions</Link>
          <Link to="/vendors" className="hover:text-gray-300">Vendors</Link>
        </div>

        <div className="">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

     
    </nav>
  );
}

export default Navbar;
