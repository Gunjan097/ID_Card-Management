import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SchoolLayout from "../../../components/layout/SchoolLayout";

const Staff = () => {
  const navigate = useNavigate();
  const [staff, setStaff] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const { data } = await axios.get("/api/staff", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      console.log(data.staff);
      setStaff(data.staff);
    } catch (err) {
      console.error("Error fetching staff:", err);
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedRows.length === 0) {
      alert("No staff selected.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete selected staff?")) return;

    try {
      await axios.delete("/api/staff", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        data: { ids: selectedRows },
      });

      fetchStaff();
      setSelectedRows([]);
    } catch (err) {
      console.error("Error deleting staff:", err);
      alert("Failed to delete staff");
    }
  };

  const handleRowSelect = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === staff.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(staff.map((s) => s._id));
    }
  };

  return (
    <SchoolLayout>
      <div className="p-6">
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-semibold">Staff Management</h2>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/school/add-staff")}
              className="bg-indigo-600 text-white px-3 py-2 rounded flex items-center gap-1"
            >
              <FiPlus /> Add Staff
            </button>
            <button
              onClick={handleDeleteSelected}
              disabled={selectedRows.length === 0}
              className="bg-red-600 text-white px-3 py-2 rounded flex items-center gap-1 disabled:opacity-50"
            >
              <FiTrash /> Delete Selected
            </button>
          </div>
        </div>

        <table className="w-full border-collapse border text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">
                <input
                  type="checkbox"
                  checked={selectedRows.length === staff.length && staff.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="border px-3 py-2">Photo</th>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Post</th>
              <th className="border px-3 py-2">Phone 1</th>
              <th className="border px-3 py-2">Phone 2</th>
              <th className="border px-3 py-2">Email</th>
              <th className="border px-3 py-2">Parents</th>
              <th className="border px-3 py-2">DOB</th>
              <th className="border px-3 py-2">Joining Date</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(s._id)}
                    onChange={() => handleRowSelect(s._id)}
                  />
                </td>
                <td className="border px-3 py-2">
                  {s.imageUrl ? (
                    <img
                      src={s.imageUrl}
                      alt={s.name}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  ) : (
                    <span className="text-gray-400">No Photo</span>
                  )}
                </td>
                <td className="border px-3 py-2">{s.name}</td>
                <td className="border px-3 py-2">{s.post}</td>
                <td className="border px-3 py-2">{s.phone1}</td>
                <td className="border px-3 py-2">{s.phone2}</td>
                <td className="border px-3 py-2">{s.email}</td>
                <td className="border px-3 py-2">{s.parentsName}</td>
                <td className="border px-3 py-2">{s.dob?.slice(0, 10)}</td>
                <td className="border px-3 py-2">{s.joiningDate?.slice(0, 10)}</td>
                <td className="border px-3 py-2 ">
                  <div className="flex gap-2 justify-center items-center ">
                  <button
                    onClick={() => navigate(`/school/add-staff/${s._id}`)}
                    className="text-indigo-600"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={async () => {
                      if (window.confirm("Delete this staff?")) {
                        await axios.delete(`/api/staff/${s._id}`, {
                          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                        });
                        fetchStaff();
                      }
                    }}
                    className="text-red-600"
                  >
                    <FiTrash />
                  </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SchoolLayout>
  );
};

export default Staff;
