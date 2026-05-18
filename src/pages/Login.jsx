import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

      const matchedUser = users.find(
          (user) =>
              user.email === email &&
              user.password === password
      );

      if (matchedUser) { 
      localStorage.setItem("isLoggedIn", true);
      localStorage.setItem("currentUser", email);

      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

              <div className="relative mb-4">

                  <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="w-full border p-2 rounded"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                  />

                  <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2 cursor-pointer"
                  >
                      {showPassword ? "🙈" : "👁️"}
                  </span>

              </div>

        <button className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>

              <p className="text-sm text-center mt-4">
                  Don’t have an account?{" "}
                  <Link
                      to="/signup"
                      className="text-blue-500 font-semibold"
                  >
                      Signup
                  </Link>
              </p> 
      </form>
    </div>
  );
};

export default Login;