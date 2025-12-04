import React from 'react';

// This page component is tailored for an 'About' section in a plant/botany-focused application.
const AboutPage = () => {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center p-4 sm:p-8">
      
      {/* Container Card */}
      <main className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl p-6 md:p-10 mt-10">
        
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-green-800 mb-6 border-b-4 border-green-300 pb-3 text-center">
          About the Plant Life Hub
        </h1>

        {/* Introduction Section - Focused on Nature */}
        <section className="mb-10 text-center">
          <p className="text-xl text-gray-700 leading-relaxed italic">
            "To plant a garden is to believe in tomorrow."
          </p>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            Our mission is to cultivate knowledge and foster a deeper connection with the botanical world. The Plant Life Hub is dedicated to providing accurate information, best practices for sustainable gardening, and tools to track the growth and health of your own green projects.
          </p>
        </section>

        {/* Core Principles/Features - Plant themed */}
        <h2 className="text-3xl font-bold text-green-700 mb-6 mt-8">
          Our Core Principles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Principle 1: Sustainable Growth */}
          <div className="bg-lime-50 p-6 rounded-xl border border-lime-200 transition duration-300 hover:shadow-lg hover:border-lime-400">
            <h3 className="text-xl font-bold text-lime-700 mb-3 flex items-center">
              <span className="mr-2 text-3xl">🌱</span> Sustainable Growth
            </h3>
            <p className="text-gray-600 text-base">
              Focusing on environmentally conscious practices, resource management, and maximizing biodiversity in every environment.
            </p>
          </div>

          {/* Principle 2: Optimal Conditions Research */}
          <div className="bg-sky-50 p-6 rounded-xl border border-sky-200 transition duration-300 hover:shadow-lg hover:border-sky-400">
            <h3 className="text-xl font-bold text-sky-700 mb-3 flex items-center">
              <span className="mr-2 text-3xl">☀️</span> Optimal Conditions
            </h3>
            <p className="text-gray-600 text-base">
              Providing data-driven insights on soil pH, sunlight exposure, and hydration needs for thousands of species.
            </p>
          </div>

          {/* Principle 3: Community & Knowledge Sharing */}
          <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 transition duration-300 hover:shadow-lg hover:border-yellow-400">
            <h3 className="text-xl font-bold text-yellow-700 mb-3 flex items-center">
              <span className="mr-2 text-3xl">🤝</span> Knowledge Cultivation
            </h3>
            <p className="text-gray-600 text-base">
              Building a vibrant community where users can share tips, identify plants, and document their growing experiences.
            </p>
          </div>
        </div>

      </main>
      
      {/* Footer / Contact */}
      <footer className="mt-10 pb-10 text-center">
        <p className="text-gray-600 text-sm">
          Join us in making the world a little greener, one plant at a time.
        </p>
      </footer>
    </div>
  );
};

export default AboutPage;