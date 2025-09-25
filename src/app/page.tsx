"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Section (Footer shifted to top) */}
      <header className="w-full bg-white border-b py-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Left - Circle Image */}
          <div className="flex items-center space-x-4">
            <img
              src="/ali.jpg"
              alt="Profile"
              className="w-30 h-30 rounded-full border"
            />
          </div>

          {/* Center - Name */}
          <div className="flex-grow text-center">
            <p className="text-lg font-semibold">Umar Waqas Rajput</p>
          </div>

          {/* Right - Empty (for balance) */}
          <div className="w-12"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center">
        <h2 className="text-2xl font-semibold">This is the Home Page</h2>
      </main>
    </div>
  );
};

export default Home;
