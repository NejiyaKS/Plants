import React from 'react';

// This component serves as the dedicated Resources page (/resources).
// It's structured to list categories of useful content for growers.
const ResourcesPage = () => {
  return (
    <div className="min-h-screen bg-green-50 p-4 sm:p-8">

      {/* Header Section */}
      <header className="max-w-4xl mx-auto text-center py-10">
        <h1 className="text-5xl font-extrabold text-green-800 mb-4">
          The Botanical Library
        </h1>
        <p className="text-xl text-gray-600">
          Dive into our collection of curated guides, articles, and scientific data to help your plants thrive.
        </p>
      </header>

      {/* Main Content: Resource Categories */}
      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">

        {/* Card 1: Beginner Guides */}
        <ResourceCard
          title="Beginner Gardening 101"
          description="Everything you need to start your first green project, from seed selection to basic care."
          icon="🌱"
          href="/guides/beginner"
          colorClass="bg-lime-100 border-lime-300 hover:shadow-lime-200"
        />

        {/* Card 2: Plant Identification */}
        <ResourceCard
          title="Species Identification Database"
          description="Access information on thousands of plants, including taxonomy, native range, and growth needs."
          icon="🔍"
          href="/data/species"
          colorClass="bg-sky-100 border-sky-300 hover:shadow-sky-200"
        />

        {/* Card 3: Pest & Disease Management */}
        <ResourceCard
          title="Pest & Disease Control"
          description="Detailed guides on identifying and treating common issues using organic and sustainable methods."
          icon="🐛"
          href="/guides/pests"
          colorClass="bg-red-100 border-red-300 hover:shadow-red-200"
        />

        {/* Card 4: Advanced Cultivation */}
        <ResourceCard
          title="Advanced Hydroponics & Soil Science"
          description="Deep dives into nutrient solutions, soil composition, and environmental control systems."
          icon="🔬"
          href="/guides/advanced"
          colorClass="bg-blue-100 border-blue-300 hover:shadow-blue-200"
        />

      </main>

      {/* Footer CTA */}
      <section className="max-w-4xl mx-auto mt-16 text-center">
        <p className="text-gray-700 text-lg mb-4">
          Can't find what you're looking for? Search our entire archive.
        </p>
        <a 
          href="/search" 
          className="inline-block bg-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-xl hover:bg-green-700 transition duration-300"
        >
          Search All Resources
        </a>
      </section>

    </div>
  );
};

// Simple reusable card component for the resources
interface ResourceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  colorClass: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, description, icon, href, colorClass }) => (
  <a 
    href={href} 
    className={`block p-6 rounded-2xl border-2 transition duration-300 transform hover:-translate-y-1 hover:shadow-lg ${colorClass}`}
  >
    <div className="flex items-center mb-4">
      <span className="text-4xl mr-4">{icon}</span>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    </div>
    <p className="text-gray-600">{description}</p>
    <div className="mt-4 text-sm font-semibold text-green-700 flex items-center">
      View Guides 
      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
    </div>
  </a>
);

export default ResourcesPage;