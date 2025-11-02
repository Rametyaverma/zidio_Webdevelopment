import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, token } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/dashboard");
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-300">
      <form
        onSubmit={handleSubmit}
        className="bg-amber-100 p-6 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-4xl font-bold mb-4 text-blue-800 text-center">Login</h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border-2 placeholder-blue-300 text-blue-600 font-bold rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border-2 placeholder-blue-300 text-blue-600 font-bold rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p
          className="text-sm text-gray-600 mt-3 text-center cursor-pointer"
          onClick={() => navigate("/register")}
        >
          Don’t have an account? Register
        </p>
      </form>
    </div>
  );
};

export default Login;
