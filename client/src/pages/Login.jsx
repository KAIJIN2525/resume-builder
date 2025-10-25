import { LockIcon, MailIcon, User2Icon } from "lucide-react";
import { useState } from "react";

const Login = () => {

    const query = new URLSearchParams(window.location.search);
    const urlState = query.get("state");
  const [state, setState] = useState(urlState || "login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="sm:w-[400px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white">
        <form onSubmit={handleSubmit}>
          <h1 className="text-gray-900 text-3xl mt-10 font-medium">
            {state === "login" ? "Login" : "Sign up"}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Please {state} to continue
          </p>
          {state !== "login" && (
            <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <User2Icon className="w-4 h-4 text-gray-600" />
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="border-none outline-none ring-0"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}
          <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <MailIcon className="w-4 h-4 text-gray-500" />
            <input
              type="email"
              name="email"
              placeholder="Email id"
              className="border-none outline-none ring-0"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <LockIcon className="w-4 h-4 text-gray-500" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border-none outline-none ring-0"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mt-4 text-left text-green-500">
            <button className="text-sm" type="reset">
              Forget password?
            </button>
          </div>
          <button
            type="submit"
            className="mt-2 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity"
          >
            {state === "login" ? "Login" : "Sign up"}
          </button>
          <p
            onClick={() =>
              setState((prev) => (prev === "login" ? "register" : "login"))
            }
            className="text-gray-500 text-sm mt-3 mb-5"
          >
            {state === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <a href="#" className="text-green-500 hover:underline">
              click here
            </a>
          </p>
        </form>

        <button
          type="button"
          className="w-full flex items-center gap-2 justify-center my-3 bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800 mb-11"
        >
          <img
            className="h-4 w-4"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png"
            alt="googleFavicon"
          />
          {state === "login" ? "Login" : "Sign up"} with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
