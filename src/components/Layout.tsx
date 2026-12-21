import { Outlet } from "react-router-dom";
import { Footer } from "@/components/Footer";

export function Layout() {
  return (
    <div className="layout">
      <main className="main">
        <div className="shell">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
