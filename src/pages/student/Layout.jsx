import { Outlet } from "react-router-dom";
import Sidebar from "../../components/student/Sidebar";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <main className="min-h-screen lg:ml-64">
        <div className="p-5 pt-20 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
