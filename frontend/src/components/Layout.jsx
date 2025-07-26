import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-white to-purple-100">
      <nav className="flex items-center justify-between p-4">
        {/* Logo on the left */}
        <div className="text-xl font-extrabold font-serif text-gray-800">👁Detectify</div>

        {/* Desktop menu on the right */}
        <div className="hidden font-bold font-sans md:flex space-x-5">
          <Link to="/" className="text-gray-800 hover:underline">Home</Link>
          <Link to="/check" className="text-gray-800 hover:underline">News Checker</Link>
          <Link to="/about" className="text-gray-800 hover:underline">About</Link>
          <Link to="/how-it-works" className="text-gray-800 hover:underline">How it works</Link>
        </div>

        {/* Hamburger menu on the right (visible on small screens) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu (only when isOpen) */}
      {isOpen && (
        <div className="md:hidden font-bold font-sans flex flex-col space-y-2 px-4 pb-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-800 font-bold hover:underline">Home</Link>
          <Link to="/check" onClick={() => setIsOpen(false)} className="text-gray-800 font-bold hover:underline">News Checker</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="text-gray-800  font-bold hover:underline">About</Link>
          <Link to="/howitworks" onClick={() => setIsOpen(false)} className="text-gray-800 font-bold  hover:underline">How it works</Link>
        </div>
      )}

      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}
