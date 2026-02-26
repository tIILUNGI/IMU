/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Schedule from "./components/Schedule";
import Organisms from "./components/Organisms";
import Location from "./components/Location";
import Footer from "./components/Footer";
import DailyMessage from "./components/DailyMessage";
import Gallery from "./components/Gallery";
import Videos from "./components/Videos";
import Admin from "./components/Admin";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for admin route in hash
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === "#admin");
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (isAdmin) {
    return <Admin />;
  }

  return (
    <div className="min-h-screen bg-white selection:bg-red-100 selection:text-red-900">
      <Navbar />
      <main>
        <Hero />
        <DailyMessage />
        <Schedule />
        <Organisms />
        <Gallery />
        <Videos />
        <Location />
      </main>
      <Footer />
      
      {/* Hidden Admin Link in Footer area */}
      <div className="text-center py-4 bg-gray-50">
        <a href="#admin" className="text-[10px] text-gray-300 hover:text-gray-500 transition-colors uppercase tracking-widest">
          Área Restrita
        </a>
      </div>
    </div>
  );
}


