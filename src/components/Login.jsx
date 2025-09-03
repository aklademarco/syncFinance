function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full" style={{ minHeight: 'auto', width: '700px' }}>
        <div className="flex flex-col items-center mb-4">
          <img src="/syncfinance_logo.svg" alt="SyncFinance logo" className="h-24 w-80 object-cover object-top rounded-xl" />
        </div>
        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 mb-1 text-base">Username or Email Address</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full border border-teal-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1 text-base">Password</label>
            <input
              type="password"
              placeholder="Enter your Password"
              className="w-full border border-teal-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div className="flex items-center justify-between text-base">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-teal-500" />
              <span className="text-teal-500">Remember Me</span>
            </label>
            <a href="#" className="text-teal-500 hover:underline">Forgotten password?</a>
          </div>
          <button
            type="submit"
            className="w-full bg-teal-500 text-white rounded-lg px-4 py-2 font-semibold hover:bg-teal-600 transition"
          >
            Login
          </button>
        </form>
        <div className="mt-6 flex flex-col gap-3">
          <button className="w-full flex items-center justify-center border border-teal-400 rounded-lg px-4 py-2 gap-2 text-gray-700 hover:bg-gray-50">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="h-5 w-5" />
            Continue With Google
          </button>
          <button className="w-full flex items-center justify-center border border-teal-400 rounded-lg px-4 py-2 gap-2 text-gray-700 hover:bg-gray-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="h-5 w-5" />
            Continue With Apple
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;