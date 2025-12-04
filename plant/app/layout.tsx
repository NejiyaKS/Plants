import React from 'react';
// Assuming these imports work in your environment.
// If you encounter errors, you may need to simplify to standard system fonts or a different Google Font setup.
import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google"; // Commented out to prevent dependency issues, using system fonts below

import "./globals.css";

// --- Custom Metadata ---
export const metadata: Metadata = {
  title: "Plant Life Hub | Sustainable Gardening & Botanical Knowledge",
  description: "Your comprehensive online resource for plant species identification, sustainable gardening guides, and community knowledge sharing.",
};

// --- Persistent UI Components (Navbar & Footer) ---

const Navbar = () => (
  <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      
      {/* Logo/Home Link */}
      <a href="/" className="text-2xl font-bold text-lime-300 hover:text-lime-400 transition duration-150">
        🌱 Plant Life Hub
      </a>

      {/* Navigation Links */}
      <div className="flex space-x-6">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/resources">Resources</NavLink>
        <NavLink href="/about">About</NavLink>
        {/* Placeholder for a user/dashboard link */}
        <NavLink href="/dashboard">Dashboard</NavLink>
      </div>
    </div>
  </nav>
);

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a 
    href={href} 
    className="text-gray-100 hover:text-lime-300 px-3 py-2 rounded-md text-sm font-medium transition duration-150"
  >
    {children}
  </a>
);


const Footer = () => (
  <footer className="bg-green-900 text-gray-300 mt-16 py-8">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-sm">
        <a href="/privacy" className="hover:text-lime-400">Privacy Policy</a>
        <a href="/terms" className="hover:text-lime-400">Terms of Service</a>
        <a href="/contact" className="hover:text-lime-400">Contact Us</a>
      </div>
      <p className="mt-6 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Plant Life Hub. Cultivating Knowledge.
      </p>
    </div>
  </footer>
);


// --- RootLayout Component ---
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Note: I've commented out the custom font application for maximum compatibility, 
  // replacing it with a basic Tailwind class. If your font setup works, you can revert this.
  return (
    <html lang="en">
      <body className="font-sans antialiased text-gray-800 bg-gray-50">
        <Navbar />
        <div className="min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}