import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditProfile() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [form, setForm] = useState({
    name: "",
    bloodGroup: "O+",
    city: "",
    phone: "",
  });

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    axios
      .get("http://localhost:5000/api/auth/profile", { headers })
      .then((res) => {
        setForm((old) => ({
          ...old,
          name: res.data.name || "",
          city: res.data.city || "",
          phone: res.data.phone || "",
        }));
      })
      .catch((err) => console.log(err));

    if (role === "donor") {
      axios
        .get("http://localhost:5000/api/donor/my-profile", { headers })
        .then((res) => {
          if (res.data) {
            setForm((old) => ({
              ...old,
              bloodGroup: res.data.bloodGroup,
            }));
          }
        })
        .catch((err) => console.log(err));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    try {
      await axios.patch("http://localhost:5000/api/auth/profile", form, {
        headers,
      });

      if (role === "donor") {
        await axios.patch("http://localhost:5000/api/donor/profile", form, {
          headers,
        });
      }

      localStorage.setItem("name", form.name);
      alert("Profile updated");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div>
      <h1>Edit Profile</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        {role === "donor" && (
          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            required
          >
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>
        )}

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditProfile;
