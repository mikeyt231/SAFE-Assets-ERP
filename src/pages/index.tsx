import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary">
      {/* Navigation */}
      <nav className="bg-secondary shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">SAFE Assets ERP</h1>
          <div className="space-x-4">
            <Link href="/dashboard" className="text-white hover:text-accent">
              Dashboard
            </Link>
            <Link href="/login" className="text-white hover:text-accent">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-white">
        <h2 className="text-5xl font-bold mb-6">Field Service Management Made Simple</h2>
        <p className="text-xl mb-8 text-gray-200">
          Manage your Customers, Sites, and Assets with our no-code/low-code GraphQL SaaS platform
        </p>
        <Link
          href="/signup"
          className="inline-block bg-accent text-secondary px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
        >
          Get Started Free
        </Link>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-white mb-12 text-center">Key Features</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-white">
            <h4 className="text-xl font-bold mb-4">Customer Management</h4>
            <p>Organize your customers and manage their information centrally</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-white">
            <h4 className="text-xl font-bold mb-4">Site Tracking</h4>
            <p>Track multiple sites per customer with location-based organization</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 text-white">
            <h4 className="text-xl font-bold mb-4">Asset Management</h4>
            <p>Monitor assets, maintenance logs, and equipment status in real-time</p>
          </div>
        </div>
      </div>
    </div>
  );
}
