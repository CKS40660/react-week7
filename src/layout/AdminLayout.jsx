import { Outlet, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    document.cookie =
      "hexToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;";
    delete axios.defaults.headers.common.Authorization;
    navigate("/login");
  };

  return (
    <div className="d-flex h-100">
      {/* 側邊選單 */}
      <aside className="p-3 text-primary">
        <h3>後台系統</h3>

        <nav className="d-flex flex-column ">
          <NavLink className="py-2" to="/admin/product">
            商品管理
          </NavLink>
          <NavLink className="py-2" to="/admin/order">
            訂單管理
          </NavLink>
        </nav>

        <button className="btn btn-primary mt-4" onClick={handleLogout}>
          登出
        </button>
      </aside>

      {/* 內容區 */}
      <main style={{ flex: 1, padding: "40px" }}>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
