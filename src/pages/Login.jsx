
import bgShapes from "../assets/BG-login.png";
import tooth from "../assets/login1.png";
import LoginImg from '../assets/login2.png';

function Login() {
  return (
    <div className="relative w-full min-h-screen bg-[#152044] flex items-center justify-center px-4 py-10">

      <img
        src={bgShapes}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <img
        src={tooth}
        className="hidden lg:block absolute right-10 bottom-10 w-[380px] animate-[slideIn_0.8s_ease-out]"
      />
      <img
        src={LoginImg}
        className="hidden lg:block absolute left-0 top-8 w-[160px] animate-[slideIn_0.8s_ease-out]"
      />

      <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl rounded-xl w-full max-w-2xl p-10 text-white animate-[fadeIn_0.8s_ease-out]">
        <h2 className="text-3xl font-bold text-center mb-2">Login</h2>
        <p className="text-center text-sm mb-6">Please enter your Login and your Password</p>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Username or Email"
            className="w-full p-3 rounded-md bg-white/20 border border-white/20 focus:outline-none focus:border-[#d4af37] focus:shadow-md transition-all duration-300"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-md bg-white/20 border border-white/20 focus:outline-none focus:border-[#d4af37] focus:shadow-md transition-all duration-300"
          />
          <div className="flex justify-between items-center text-xs text-gray-300">
            <span></span>
            <span className="cursor-pointer hover:underline">Forgot password?</span>
          </div>
          <button className="w-full py-3 bg-[#d4af37] rounded-md text-white font-semibold hover:bg-[#c49d2e] transition-colors duration-300">
            Login
          </button>
          <div className="w-full">
            <button type="button" className="w-full py-3 bg-black rounded-md flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors duration-300">
              <img src="https://img.icons8.com/color/24/000000/google-logo.png" alt="Google" />
              Or, sign-in with Google
            </button>
          </div>
          <p className="text-center text-gray-300 text-sm">
            Not a member yet?{" "}
            <button
              type="button"
              onClick={() => window.location.href = "/register"}
              className="text-[#d4af37] cursor-pointer underline font-semibold"
            >
              Register
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

