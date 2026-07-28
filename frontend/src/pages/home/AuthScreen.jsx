import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Sparkles } from "lucide-react";

const AuthScreen = () => {
	const [email, setEmail] = useState("");
	const navigate = useNavigate();

	const handleFormSubmit = (e) => {
		e.preventDefault();
		navigate("/signup?email=" + email);
	};

	return (
		<div className='hero-bg relative min-h-screen bg-[#0a0a0d] overflow-x-hidden'>
			{/* Navbar */}
			<header className='max-w-6xl mx-auto flex items-center justify-between p-6 z-20 relative'>
				<Link to={"/"} className='transition-transform hover:scale-105 active:scale-95'>
					<img src='/netflix-logo.png' alt='Netflix Logo' className='w-32 md:w-44 drop-shadow-md' />
				</Link>
				<Link
					to={"/login"}
					className='text-white bg-[#E50914] hover:bg-red-700 font-bold py-2 px-5 rounded-xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105 active:scale-95 text-sm'
				>
					Sign In
				</Link>
			</header>

			{/* hero section */}
			<div className='flex flex-col items-center justify-center text-center py-28 md:py-40 text-white max-w-4xl mx-auto px-4 z-10 relative'>
				<div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6 text-xs font-semibold tracking-wider text-red-400 uppercase shadow-lg'>
					<Sparkles className='size-3.5 fill-red-400' /> Cinema Grade Streaming Platform
				</div>

				<h1 className='text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-none text-balance'>
					Unlimited movies, TV shows, and more
				</h1>
				<p className='text-lg md:text-2xl text-gray-300 font-medium mb-3'>
					Watch anywhere. Cancel anytime.
				</p>
				<p className='text-sm md:text-base text-gray-400 mb-8 max-w-xl'>
					Ready to watch? Enter your email to create or restart your membership.
				</p>

				<form className='flex flex-col sm:flex-row gap-3 w-full max-w-2xl bg-white/5 p-2 rounded-2xl border border-white/15 backdrop-blur-md shadow-2xl' onSubmit={handleFormSubmit}>
					<input
						type='email'
						placeholder='Email address'
						className='p-3.5 rounded-xl flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/30 text-base'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<button className='bg-[#E50914] hover:bg-red-700 text-white font-bold text-lg px-8 py-3.5 rounded-xl flex justify-center items-center gap-2 shadow-lg shadow-red-600/40 transition-all duration-300 hover:scale-105 active:scale-95 flex-shrink-0'>
						Get Started
						<ChevronRight className='size-6' />
					</button>
				</form>
			</div>

			{/* separator */}
			<div className='h-1 w-full bg-gradient-to-r from-transparent via-white/10 to-transparent' aria-hidden='true' />

			{/* 1st section */}
			<div className='py-16 md:py-24 bg-[#0a0a0d] text-white border-b border-white/5'>
				<div className='flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col px-6 gap-8'>
					{/* left side */}
					<div className='flex-1 text-center md:text-left'>
						<h2 className='text-3xl md:text-5xl font-extrabold mb-4 tracking-tight'>Enjoy on your TV</h2>
						<p className='text-base md:text-xl text-gray-300 font-normal leading-relaxed'>
							Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
						</p>
					</div>
					{/* right side */}
					<div className='flex-1 relative max-w-lg'>
						<img src='/tv.png' alt='Tv image' className='z-20 relative drop-shadow-2xl' />
						<video
							className='absolute top-[20%] left-[13%] w-[74%] z-10 rounded'
							playsInline
							autoPlay={true}
							muted
							loop
						>
							<source src='/hero-vid.m4v' type='video/mp4' />
						</video>
					</div>
				</div>
			</div>

			{/* 2nd section */}
			<div className='py-16 md:py-24 bg-[#0d0d12] text-white border-b border-white/5'>
				<div className='flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col-reverse px-6 gap-8'>
					{/* left side */}
					<div className='flex-1 relative max-w-lg'>
						<div className='relative'>
							<img src='/stranger-things-lg.png' alt='Stranger Things img' className='rounded-2xl shadow-2xl ring-1 ring-white/10' />

							<div className='flex items-center gap-3 absolute bottom-6 left-1/2 -translate-x-1/2 glass-card w-4/5 h-20 rounded-2xl border border-white/15 px-4 shadow-2xl backdrop-blur-xl'>
								<img src='/stranger-things-sm.png' alt='image' className='h-14 rounded-lg object-cover' />
								<div className='flex justify-between items-center w-full'>
									<div className='flex flex-col'>
										<span className='text-sm md:text-base font-bold text-white'>Stranger Things</span>
										<span className='text-xs text-red-400 font-medium'>Downloading...</span>
									</div>
									<img src='/download-icon.gif' alt='' className='h-10' />
								</div>
							</div>
						</div>
					</div>

					{/* right side */}
					<div className='flex-1 md:text-left text-center'>
						<h2 className='text-3xl md:text-5xl font-extrabold mb-4 tracking-tight text-balance'>
							Download your shows to watch offline
						</h2>
						<p className='text-base md:text-xl text-gray-300 font-normal leading-relaxed'>
							Save your favorites easily and always have something to watch.
						</p>
					</div>
				</div>
			</div>

			{/* 3rd section */}
			<div className='py-16 md:py-24 bg-[#0a0a0d] text-white border-b border-white/5'>
				<div className='flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col px-6 gap-8'>
					{/* left side */}
					<div className='flex-1 text-center md:text-left'>
						<h2 className='text-3xl md:text-5xl font-extrabold mb-4 tracking-tight'>Watch everywhere</h2>
						<p className='text-base md:text-xl text-gray-300 font-normal leading-relaxed'>
							Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
						</p>
					</div>

					{/* right side */}
					<div className='flex-1 relative overflow-hidden max-w-lg'>
						<img src='/device-pile.png' alt='Device image' className='z-20 relative drop-shadow-2xl' />
						<video
							className='absolute top-[10%] left-[18%] w-[63%] z-10'
							playsInline
							autoPlay={true}
							muted
							loop
						>
							<source src='/video-devices.m4v' type='video/mp4' />
						</video>
					</div>
				</div>
			</div>

			{/* 4th section*/}
			<div className='py-16 md:py-24 bg-[#0d0d12] text-white'>
				<div className='flex max-w-6xl mx-auto items-center justify-center flex-col-reverse md:flex-row px-6 gap-8'>
					{/* left */}
					<div className='flex-1 relative max-w-lg'>
						<img src='/kids.png' alt='Kids profile' className='rounded-2xl drop-shadow-2xl' />
					</div>
					{/* right */}
					<div className='flex-1 text-center md:text-left'>
						<h2 className='text-3xl md:text-5xl font-extrabold mb-4 tracking-tight'>Create profiles for kids</h2>
						<p className='text-base md:text-xl text-gray-300 font-normal leading-relaxed'>
							Send kids on adventures with their favorite characters in a space made just for them—free with your membership.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};
export default AuthScreen;
