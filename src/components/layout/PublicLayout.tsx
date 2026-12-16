import { Outlet } from "react-router-dom";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">

      {/* Main Navigation */}
      <Navbar />

      {/* Current Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default PublicLayout;