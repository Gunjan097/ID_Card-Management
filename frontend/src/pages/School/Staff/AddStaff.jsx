import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SchoolLayout from "../../../components/layout/SchoolLayout";

const AddStaff = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // if editing
  const [formData, setFormData] = useState({
    name: "",
    post: "",
    phone1: "",
    phone2: "",
    email: "",
    parentsName: "",
    dob: "",
    joiningDate: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // If editing, fetch staff data
  useEffect(() => {
    if (id) {
      fetchStaff();
    }
  }, [id]);

  const fetchStaff = async () => {
    try {
      const { data } = await axios.get(`/api/staff/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      console.log(data);
      setFormData({
        name: data.name || "",
        post: data.post || "",
        phone1: data.phone1 || "",
        phone2: data.phone2 || "",
        email: data.email || "",
        parentsName: data.parentsName || "",
        dob: data.dob ? data.dob.slice(0, 10) : "",
        joiningDate: data.joiningDate ? data.joiningDate.slice(0, 10) : "",
      });
      setPreview(data.imageUrl || null);
    } catch (err) {
      console.error("Failed to fetch staff:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const staffData = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) staffData.append(key, formData[key]);
      });
      if (image) staffData.append("image", image);

      if (id) {
        // update staff
        await axios.put(`/api/staff/${id}`, staffData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          "Content-Type": "multipart/form-data",
        });
        alert("Staff updated successfully");
      } else {
        // create staff
        await axios.post("/api/staff", staffData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          "Content-Type": "multipart/form-data",
        });
        alert("Staff added successfully");
      }

      navigate("/school/staff");
    } catch (err) {
      console.error("Error adding staff:", err);
      if (err.response && err.response.data && err.response.data.message) {
        alert(`Failed: ${err.response.data.message}`);
      } else {
        alert("Failed to add staff");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SchoolLayout>
      <div className="p-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">
          {id ? "Edit Staff" : "Add Staff"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Staff fields */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="text"
            name="post"
            placeholder="Post (e.g. Teacher, Principal)"
            value={formData.post}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="phone1"
            placeholder="Phone 1"
            value={formData.phone1}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="phone2"
            placeholder="Phone 2"
            value={formData.phone2}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="parentsName"
            placeholder="Parent's Name"
            value={formData.parentsName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm text-gray-600">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-600">Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Staff Photo</label>
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-32 h-32 object-cover rounded mb-2"
              />
            )}
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
          >
            {loading ? "Saving..." : id ? "Update Staff" : "Add Staff"}
          </button>
        </form>
      </div>
    </SchoolLayout>
  );
};

export default AddStaff;
