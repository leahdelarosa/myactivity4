import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="logo" aria-hidden="true"></div>
          <div>
            <h1 style={{ margin: 0 }}>Price Checker</h1>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Pricing & API practice</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={({isActive})=> isActive? "active":""}>Home</NavLink>
          <NavLink to="/price-checker" className={({isActive})=> isActive? "active":""}>Price Checker</NavLink>
          <NavLink to="/api-practice" className={({isActive})=> isActive? "active":""}>API Practice</NavLink>
        </nav>
      </header>

      <hr />
      <main style={{ marginTop: 16 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
