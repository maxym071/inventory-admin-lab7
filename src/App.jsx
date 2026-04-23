import { Routes, Route, NavLink } from "react-router-dom";
import AdminInventory from "./pages/AdminInventory";
import AdminInventoryCreate from "./pages/AdminInventoryCreate";
import AdminInventoryEdit from "./pages/AdminInventoryEdit";
import AdminInventoryDetails from "./pages/AdminInventoryDetails";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">

          {/* просто текст без лого */}
          <h1>Адмін-панель складу</h1>

          <nav className="nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Інвентар
            </NavLink>

            <NavLink
              to="/create"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Додати
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container page-content">
        <Routes>
          <Route path="/" element={<AdminInventory />} />
          <Route path="/create" element={<AdminInventoryCreate />} />
          <Route path="/inventory/:id" element={<AdminInventoryDetails />} />
          <Route path="/inventory/:id/edit" element={<AdminInventoryEdit />} />
        </Routes>
      </main>
    </div>
  );
}