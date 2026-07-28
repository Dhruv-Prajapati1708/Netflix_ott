import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authUser";

const SignUpPage = () => {
	const { searchParams } = new URL(document.location);
	const emailValue = searchParams.get("email");

	const [email, setEmail] = useState(emailValue || "");
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const { signup, isSigningUp } = useAuthStore();

	const handleSignUp = (e) => {
		e.preventDefault();
		signup({ email, username, password });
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
						Create Account
					</h1>
					<p className='text-center text-gray-400 text-sm'>
						Start streaming today. Cancel anytime.
					</p>

					<form className='space-y-4' onSubmit={handleSignUp}>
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
							<label htmlFor='username' className='text-xs font-semibold uppercase tracking-wider text-gray-300 block mb-1.5'>
								Username
							</label>
							<input
								type='text'
								className='w-full px-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all text-sm'
								placeholder='johndoe'
								id='username'
								value={username}
								onChange={(e) => setUsername(e.target.value)}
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
							className='w-full py-3.5 bg-[#E50914] text-white font-bold rounded-xl hover:bg-red-700 shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 mt-2'
							disabled={isSigningUp}
						>
							{isSigningUp ? "Creating Account..." : "Sign Up"}
						</button>
					</form>
					<div className='text-center text-sm text-gray-400 pt-2'>
						Already a member?{" "}
						<Link to={"/login"} className='text-red-500 font-semibold hover:underline ml-1'>
							Sign in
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
export default SignUpPage;
