import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash, FiDownload, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SchoolLayout from "../../../components/layout/SchoolLayout";
import ImportStudents from "../../../components/ImportStudents";

const Students = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedRows, setSelectedRows] = useState([]);
  const limit = 10;

  useEffect(() => {
    fetchStudents();
  }, [page, search, selectedClass]);

  const fetchStudents = async () => {
    try {
      const { data } = await axios.get("/api/students", {
        params: { page, limit, search, className: selectedClass },
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setStudents(data.students);
      setPages(data.pages);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const { data } = await axios.get("/api/classes", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setClasses(data.classes);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredStudents = students.filter((s) => {
    const matchesClass = selectedClass ? s.className === selectedClass : true;
    const matchesSearch = search
      ? s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.rollNo?.toLowerCase().includes(search.toLowerCase()) ||
        s.uniqueId?.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchesClass && matchesSearch;
  });

  const exportCSV = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/students/export", {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "students.xlsx");
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
      alert("Failed to export students");
    }
  };

  // ✅ ONE delete function for single & multiple
  const handleDelete = async (ids) => {
    const idArray = Array.isArray(ids) ? ids : [ids];

    if (idArray.length === 0) {
      alert("No students selected.");
      return;
    }

    const confirmMessage =
      idArray.length === 1
        ? "Are you sure you want to delete this student?"
        : "Are you sure you want to delete these students?";

    if (!window.confirm(confirmMessage)) return;

    try {
      await axios.delete("/api/students", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        data: { ids: idArray },
      });

      fetchStudents();
      setSelectedRows([]); // clear after batch delete
    } catch (err) {
      console.error("Error deleting students:", err);
      alert("Error deleting students");
    }
  };

  const handleRowSelect = (id) => {
    setSelectedRows((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((item) => item !== id)
        : [...prevSelected, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === filteredStudents.length) {
      setSelectedRows([]); // Deselect all
    } else {
      setSelectedRows(filteredStudents.map((student) => student._id)); // Select all
    }
  };

  return (
    <SchoolLayout>
      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-3">
          <div className="flex gap-3">
            <select
              className="border rounded p-2"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">All Classes</option>
              {classes.map((cls, idx) => (
                <option key={idx} value={cls}>
                  {cls}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Search by name, roll no, or ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded p-2"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={exportCSV}
              className="bg-green-500 text-white px-3 py-2 rounded flex items-center gap-1"
            >
              <FiDownload /> Export
            </button>

            <ImportStudents onSuccess={fetchStudents} />
            <button
              onClick={() => navigate("/school/add-student/")}
              className="bg-indigo-600 text-white px-3 py-2 rounded flex items-center gap-1"
            >
              <FiPlus /> Add Student
            </button>

            <button
              onClick={() => handleDelete(selectedRows)}
              disabled={selectedRows.length === 0}
              className="bg-red-600 text-white px-3 py-2 rounded flex items-center gap-1"
            >
              <FiTrash /> Remove Selected
            </button>
          </div>
        </div>

        <table className="w-full border-collapse border text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">
                <input
                  type="checkbox"
                  checked={selectedRows.length === filteredStudents.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="border px-3 py-2">Photo</th>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Roll No</th>
              <th className="border px-3 py-2">Class</th>
              <th className="border px-3 py-2">Gender</th>
              <th className="border px-3 py-2">Father</th>
              <th className="border px-3 py-2">Mother</th>
              <th className="border px-3 py-2">Phone</th>
              <th className="border px-3 py-2">DOB</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(s._id)}
                    onChange={() => handleRowSelect(s._id)}
                  />
                </td>
                <td className="border px-3 py-2">
                  {s.photo ? (
                    <img
                      src={s.photo}
                      alt={s.name}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  ) : (
                    <span className="text-gray-400">No Photo</span>
                  )}
                </td>
                <td className="border px-3 py-2">{s.name}</td>
                <td className="border px-3 py-2">{s.rollNo}</td>
                <td className="border px-3 py-2">{s.className}</td>
                <td className="border px-3 py-2">{s.gender}</td>
                <td className="border px-3 py-2">{s.fatherName}</td>
                <td className="border px-3 py-2">{s.motherName}</td>
                <td className="border px-3 py-2">{s.phone}</td>
                <td className="border px-3 py-2">{s.dob}</td>
                <td className="border px-3 py-2 align-middle">
                  <div className="flex gap-2 justify-center items-center ">
                  <button
                    onClick={() => navigate(`/school/edit-student/${s._id}`)}
                    className="text-indigo-600"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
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

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div>
            Showing {page * limit - limit + 1} -{" "}
            {Math.min(page * limit, total)} of {total} students
          </div>
          <div>
            <button
              onClick={() => setPage(page > 1 ? page - 1 : page)}
              disabled={page === 1}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Prev
            </button>
            <button
              onClick={() => setPage(page < pages ? page + 1 : page)}
              disabled={page === pages}
              className="bg-gray-300 px-4 py-2 rounded ml-2"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </SchoolLayout>
  );
};

export default Students;
