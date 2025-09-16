import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/ui/Navbar";
import { FaUserShield, FaSchool, FaUsers } from "react-icons/fa";

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState({ admins: 0, schools: 0, students: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/superadmin/login");
          return;
        }

        const res = await axios.get("/api/superadmin/schools", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("superAdminToken");
    localStorage.removeItem("superAdminName");
    navigate("/superadmin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <Navbar
        title="SuperAdmin Dashboard"
        user={localStorage.getItem("superAdminName")}
        onLogout={handleLogout}
      />

      {/* Secondary Navbar */}
      <div className="bg-white shadow-sm px-6 py-3 flex space-x-6">
        <button
          onClick={() => navigate("/superadmin/admins")}
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Manage Admins
        </button>
        <button
          onClick={() => navigate("/superadmin/schools")}
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Manage Schools
        </button>
      </div>

      {/* Dashboard Content */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p>Loading stats...</p>
        ) : (
          <>
            {/* Admins */}
            <div className="bg-white shadow rounded-lg p-6 flex items-center">
              <FaUserShield className="text-blue-600 text-3xl mr-4" />
              <div>
                <h2 className="text-lg font-semibold">Admins</h2>
                <p className="text-2xl font-bold">{stats.admins}</p>
              </div>
            </div>

            {/* Schools */}
            <div className="bg-white shadow rounded-lg p-6 flex items-center">
              <FaSchool className="text-green-600 text-3xl mr-4" />
              <div>
                <h2 className="text-lg font-semibold">Schools</h2>
                <p className="text-2xl font-bold">{stats.schools}</p>
              </div>
            </div>

            {/* Students */}
            <div className="bg-white shadow rounded-lg p-6 flex items-center">
              <FaUsers className="text-purple-600 text-3xl mr-4" />
              <div>
                <h2 className="text-lg font-semibold">Students</h2>
                <p className="text-2xl font-bold">{stats.students}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
