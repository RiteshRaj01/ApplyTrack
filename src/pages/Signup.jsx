import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = (e) => {
  e.preventDefault();

  const existingUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  existingUsers.push(formData);

  localStorage.setItem(
    "users",
    JSON.stringify(existingUsers)
  );

  alert("Signup successful");

  navigate("/login");
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-6 rounded-lg shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Signup
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={handleChange}
        />

        <button className="bg-green-500 text-white w-full py-2 rounded">
          Signup
        </button>

              <p className="text-sm text-center mt-4">
                  Already have an account?{" "}
                  <Link
                      to="/login"
                      className="text-blue-500 font-semibold"
                  >
                      Login
                  </Link>
              </p>

      </form>
    </div>
  );
};

export default Signup;