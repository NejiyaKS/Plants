import React from 'react';

// This component serves as the homepage (/) for the Plant Life Hub.
// It is a static server component, focusing on a clean and welcoming introduction.
const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section: Welcoming Banner */}
      <header className="bg-gradient-to-br from-green-700 to-lime-600 text-white py-20 shadow-xl rounded-b-3xl">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-6xl font-extrabold mb-4 animate-fadeIn">
            Nurturing Tomorrow's Green Spaces
          </h1>
          <p className="text-xl font-light opacity-90 max-w-2xl mx-auto">
            Your comprehensive guide to botanical knowledge, sustainable gardening, and community growth.
          </p>
          <div className="mt-8">
            <a 
              href="/resources" 
              className="inline-block bg-lime-200 text-green-900 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-lime-300 transition duration-300 transform hover:scale-105"
            >
              Explore Resources
            </a>
          </div>
        </div>
      </header>

      {/* Content Section: Quick Links and Stats */}
      <main className="max-w-6xl mx-auto p-4 md:p-10">

        {/* Feature Highlights */}
        <section className="mt-12 text-center">
          <h2 className="text-4xl font-bold text-green-800 mb-8">
            Why Grow With Us?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Stat Card 1: Species */}
            <div className="p-6 bg-green-50 rounded-xl shadow-md border-t-4 border-green-400">
              <p className="text-5xl font-extrabold text-green-600">8,000+</p>
              <p className="mt-2 text-lg text-gray-700">Species in Database</p>
            </div>

            {/* Stat Card 2: Articles */}
            <div className="p-6 bg-green-50 rounded-xl shadow-md border-t-4 border-green-400">
              <p className="text-5xl font-extrabold text-green-600">450</p>
              <p className="mt-2 text-lg text-gray-700">Expert Articles</p>
            </div>

            {/* Stat Card 3: Community */}
            <div className="p-6 bg-green-50 rounded-xl shadow-md border-t-4 border-green-400">
              <p className="text-5xl font-extrabold text-green-600">50K+</p>
              <p className="mt-2 text-lg text-gray-700">Active Growers</p>
            </div>
            
            {/* Stat Card 4: Tools */}
            <div className="p-6 bg-green-50 rounded-xl shadow-md border-t-4 border-green-400">
              <p className="text-5xl font-extrabold text-green-600">3</p>
              <p className="mt-2 text-lg text-gray-700">Interactive Tools</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 bg-lime-100 p-8 rounded-2xl text-center">
          <h3 className="text-3xl font-bold text-green-800 mb-3">
            Start Your Garden Journey Today
          </h3>
          <p className="text-gray-700 mb-6">
            Access guides, track your plant health, and connect with fellow enthusiasts.
          </p>
          <a 
            href="/dashboard" 
            className="inline-block bg-green-600 text-white font-semibold py-3 px-10 rounded-lg shadow-xl hover:bg-green-700 transition duration-300"
          >
            Get Started
          </a>
        </section>

      </main>

      {/* Simple Footer */}
      <footer className="mt-16 py-6 border-t border-gray-100 text-center text-gray-500">
        &copy; {new Date().getFullYear()} Plant Life Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;