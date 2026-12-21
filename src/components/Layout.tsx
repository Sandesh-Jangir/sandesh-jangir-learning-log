import { Outlet } from "react-router-dom";
import { Footer } from "@/components/Footer";
import favicon from "@/assets/favicon.svg";

export function Layout() {
  return (
    <div className="layout">
      <img src={favicon} alt="Favicon" className="page-favicon" />
      <main className="main">
        <div className="shell">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
