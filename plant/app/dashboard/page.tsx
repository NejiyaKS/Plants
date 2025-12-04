'use client'; 
// Use client directive is often needed for dashboards which rely on user-specific state and interaction

import React from 'react';

// This is a placeholder for the user's personalized dashboard.
const DashboardPage = () => {
  return (
    <div className="min-h-[calc(100vh-14rem)] bg-gray-50 p-4 sm:p-8 flex justify-center">
      
      {/* Dashboard Container */}
      <main className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-6 md:p-10 mt-10">
        
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-green-800 mb-6 border-b-2 border-green-200 pb-2">
          Your Personal Garden Dashboard
        </h1>

        {/* Status Message */}
        <div className="bg-lime-50 p-6 rounded-xl border border-lime-200 text-center mb-8">
          <p className="text-xl font-medium text-green-700">
            Welcome back! This is where you'll track the health, watering schedules, and progress of your plants.
          </p>
          <p className="mt-2 text-gray-600">
            Feature development for personalized plant tracking is currently in progress.
          </p>
        </div>

        {/* Quick Actions Placeholder */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <DashboardActionCard title="Add New Plant" icon="➕" />
          <DashboardActionCard title="View Alerts" icon="🔔" />
          <DashboardActionCard title="Water Now" icon="💧" />
        </div>

      </main>
    </div>
  );
};

// Helper component for dashboard actions
const DashboardActionCard = ({ title, icon }: { title: string, icon: string }) => (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100 text-center hover:shadow-lg transition duration-200 cursor-pointer">
        <span className="text-3xl block mb-2">{icon}</span>
        <p className="text-lg font-semibold text-gray-700">{title}</p>
    </div>
);

export default DashboardPage;