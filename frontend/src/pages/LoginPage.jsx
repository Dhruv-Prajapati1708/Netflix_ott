import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authUser";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const { login, isLoggingIn } = useAuthStore();

	const handleLogin = (e) => {
		e.preventDefault();
		login({ email, password });
	};

	return (
		<div className='min-h-screen w-full hero-bg flex flex-col justify-between overflow-x-hidden relative'>
			<header className='max-w-6xl w-full mx-auto flex items-center justify-between p-6 z-10'>
				<Link to={"/"} className='transition-transform hover:scale-105 active:scale-95'>
					<img src='/netflix-logo.png' alt='logo' className='w-36 md:w-44 drop-shadow-lg' />
				</Link>
			</header>

			<div className='flex-1 flex justify-center items-center px-4 py-8 z-10'>
				<div className='w-full max-w-md p-8 md:p-10 space-y-6 glass-card rounded-3xl border border-white/15 shadow-2xl backdrop-blur-xl'>
					<h1 className='text-center text-white text-3xl font-extrabold tracking-tight mb-2'>
						Sign In
					</h1>
					<p className='text-center text-gray-400 text-sm'>
						Welcome back! Please enter your details.
					</p>

					<form className='space-y-5' onSubmit={handleLogin}>
						<div>
							<label htmlFor='email' className='text-xs font-semibold uppercase tracking-wider text-gray-300 block mb-1.5'>
								Email Address
							</label>
							<input
								type='email'
								className='w-full px-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all text-sm'
								placeholder='you@example.com'
								id='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
						</div>

						<div>
							<label htmlFor='password' className='text-xs font-semibold uppercase tracking-wider text-gray-300 block mb-1.5'>
								Password
							</label>
							<input
								type='password'
								className='w-full px-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all text-sm'
								placeholder='••••••••'
								id='password'
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
						</div>

						<button
							className='w-full py-3.5 bg-[#E50914] text-white font-bold rounded-xl hover:bg-red-700 shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50'
							disabled={isLoggingIn}
						>
							{isLoggingIn ? "Signing In..." : "Sign In"}
						</button>
					</form>
					<div className='text-center text-sm text-gray-400 pt-2'>
						Don't have an account?{" "}
						<Link to={"/signup"} className='text-red-500 font-semibold hover:underline ml-1'>
							Sign Up now
						</Link>
					</div>
				</div>
			</div>

			<footer className='py-6 text-center text-xs text-gray-500 z-10'>
				Netflix Clone &copy; {new Date().getFullYear()} — Built with React & Node.js
			</footer>
		</div>
	);
};
export default LoginPage;
