import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { email, password } = formData;
  const [isChecked, setIsChecked] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isError, message } = useSelector((state) => state.auth);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onCheckboxChange = () => setIsChecked(!isChecked);

  const onSubmit = (e) => {
    e.preventDefault();
    if (isChecked) {
      dispatch(login({ email, password }))
        .unwrap()
        .then((response) => {
          const { user } = response;
          localStorage.setItem("userInfo", JSON.stringify(user));
          navigate("/");
        })
        .catch(() => {});
    } else {
      alert("Please accept the Privacy Policy to continue.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 pt-1">
      <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Login
        </h1>

        <form onSubmit={onSubmit}>
          {isError && (
            <p className="text-red-500 mb-4 text-center">{message}</p>
          )}

          <div className="mb-5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Enter your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={onChange}
              placeholder="name@example.com"
              className="w-full p-2.5 border rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Enter your password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={onChange}
              placeholder="********"
              className="w-full p-2.5 border rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="privacy-policy"
                type="checkbox"
                checked={isChecked}
                onChange={onCheckboxChange}
                className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
            <label
              htmlFor="privacy-policy"
              className="ml-2 text-sm text-gray-700"
            >
              I accept the{" "}
              <Link
                to="/privacy-policy"
                className="text-blue-600 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {isLoading ? "Logging in..." : "Submit"}
          </button>
        </form>

        <p className="text-sm mt-4 text-center text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register here
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default Login;
