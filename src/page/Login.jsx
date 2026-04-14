import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function Login() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (isSignup) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        alert("Signup successful! Check email.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        navigate("/browse");
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-black/80 p-8 rounded w-[350px] shadow-lg">

        {/* 🔥 HEADING */}
        <h1 className="text-4xl font-bold mb-2">
          {isSignup ? "Sign Up" : "Sign In"}
        </h1>

        <p className="text-gray-400 mb-6">
          {isSignup
            ? "Create a new account"
            : "Login to your account"}
        </p>

        {/* Email */}
        <input
          className="w-full p-3 mb-4 text-black rounded"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          className="w-full p-3 mb-4 text-black rounded"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleAuth}
          className="w-full bg-red-600 py-2 rounded font-bold hover:bg-red-700"
        >
          {isSignup ? "Sign Up" : "Sign In"}
        </button>

        {/* 🔄 Toggle Section */}
        <div className="mt-6 text-sm text-gray-400">
          {isSignup ? "Already have an account?" : "New to Netflix?"}

          <span
            className="text-white cursor-pointer ml-2 underline"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;