import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, Menu, Search, X, ShieldCheck } from "lucide-react";
import { useAuthStore } from "../store/authUser";
import { useContentStore } from "../store/content";

const Navbar = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	const profileRef = useRef(null);

	const { user, logout } = useAuthStore();
	const { contentType, setContentType } = useContentStore();
	const location = useLocation();

	const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
	const toggleProfile = () => setIsProfileOpen((prev) => !prev);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (profileRef.current && !profileRef.current.contains(event.target)) {
				setIsProfileOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<header className='fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-nav px-4 md:px-12 h-20 flex items-center justify-between shadow-2xl'>
			<div className='flex items-center gap-8 md:gap-12'>
				<Link to='/' className='flex items-center transition-transform hover:scale-105 active:scale-95'>
					<img src='/netflix-logo.png' alt='Netflix Logo' className='w-28 sm:w-36 drop-shadow-md' />
				</Link>

				{/* desktop navbar items */}
				<nav className='hidden sm:flex gap-1 items-center bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-md'>
					<Link
						to='/'
						className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${location.pathname === "/" && contentType === "movie"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-300 hover:text-white hover:bg-white/10"
							}`}
						onClick={() => setContentType("movie")}
					>
						Movies
					</Link>
					<Link
						to='/'
						className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${location.pathname === "/" && contentType === "tv"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-300 hover:text-white hover:bg-white/10"
							}`}
						onClick={() => setContentType("tv")}
					>
						TV Shows
					</Link>
					<Link
						to='/history'
						className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${location.pathname === "/history"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-300 hover:text-white hover:bg-white/10"
							}`}
					>
						Search History
					</Link>
				</nav>
			</div>

			<div className='flex gap-3 items-center'>
				<Link
					to={"/search"}
					className='p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-200 hover:text-white border border-white/10 transition-all duration-300 hover:scale-105 active:scale-95'
					title='Search'
				>
					<Search className='size-5' />
				</Link>

				<div className='relative flex items-center gap-2 pl-2 border-l border-white/10' ref={profileRef}>
					{/* Red Smile Logo / Avatar with Hover & Click */}
					<div
						className='relative cursor-pointer group'
						onClick={toggleProfile}
						onMouseEnter={() => setIsHovered(true)}
						onMouseLeave={() => setIsHovered(false)}
						title={`Registered User: ${user?.username || "Profile"}`}
					>
						<img
							src={user?.image}
							alt='Avatar'
							className='h-10 w-10 rounded-full object-cover ring-2 ring-red-600/60 shadow-lg shadow-red-600/20 transition-all duration-300 group-hover:scale-110 group-hover:ring-4 group-hover:ring-red-500'
						/>

						{/* Hover Tooltip */}
						{isHovered && !isProfileOpen && (
							<div className='absolute right-0 top-12 whitespace-nowrap bg-black/90 text-white text-xs font-semibold px-3 py-1.5 rounded-md border border-white/15 shadow-xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-150 z-50 flex items-center gap-1.5 pointer-events-none'>
								<span className='w-2 h-2 rounded-full bg-red-500 animate-pulse'></span>
								<span>{user?.username || "Registered User"}</span>
							</div>
						)}
					</div>

					<button
						onClick={logout}
						className='p-2 rounded-full bg-white/5 hover:bg-red-600/20 text-gray-300 hover:text-red-500 border border-white/10 hover:border-red-500/30 transition-all duration-300'
						title='Logout'
					>
						<LogOut className='size-5' />
					</button>

					{/* Profile Dropdown on Click */}
					{isProfileOpen && (
						<div className='absolute right-0 top-14 w-64 bg-[#14141c]/95 border border-white/15 rounded-2xl p-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-3 duration-200 z-50'>
							<div className='flex items-center gap-3 pb-3 border-b border-white/10'>
								<img
									src={user?.image}
									alt='Avatar'
									className='h-12 w-12 rounded-full object-cover ring-2 ring-red-600 shadow-md'
								/>
								<div className='overflow-hidden'>
									<div className='flex items-center gap-1 text-xs text-red-500 font-semibold tracking-wider uppercase mb-0.5'>
										<ShieldCheck className='size-3.5' /> Registered User
									</div>
									<p className='text-sm font-bold text-white truncate' title={user?.username}>
										{user?.username}
									</p>
									<p className='text-xs text-gray-400 truncate' title={user?.email}>
										{user?.email}
									</p>
								</div>
							</div>

							<div className='mt-3 flex flex-col gap-1'>
								<button
									onClick={logout}
									className='w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/20 hover:border-transparent font-medium text-sm transition-all duration-200 shadow-sm'
								>
									<LogOut className='size-4' /> Log Out
								</button>
							</div>
						</div>
					)}
				</div>

				<button
					className='sm:hidden p-2 rounded-lg bg-white/5 text-gray-200 hover:bg-white/10'
					onClick={toggleMobileMenu}
				>
					{isMobileMenuOpen ? <X className='size-6' /> : <Menu className='size-6' />}
				</button>
			</div>

			{/* mobile navbar items */}
			{isMobileMenuOpen && (
				<div className='absolute top-20 left-4 right-4 sm:hidden bg-[#14141c]/95 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200 flex flex-col gap-2'>
					<Link
						to={"/"}
						className={`px-4 py-3 rounded-xl font-medium transition-all ${contentType === "movie" && location.pathname === "/" ? "bg-[#E50914] text-white" : "text-gray-300 hover:bg-white/5"
							}`}
						onClick={() => {
							setContentType("movie");
							toggleMobileMenu();
						}}
					>
						Movies
					</Link>
					<Link
						to={"/"}
						className={`px-4 py-3 rounded-xl font-medium transition-all ${contentType === "tv" && location.pathname === "/" ? "bg-[#E50914] text-white" : "text-gray-300 hover:bg-white/5"
							}`}
						onClick={() => {
							setContentType("tv");
							toggleMobileMenu();
						}}
					>
						TV Shows
					</Link>
					<Link
						to={"/history"}
						className={`px-4 py-3 rounded-xl font-medium transition-all ${location.pathname === "/history" ? "bg-[#E50914] text-white" : "text-gray-300 hover:bg-white/5"
							}`}
						onClick={toggleMobileMenu}
					>
						Search History
					</Link>
				</div>
			)}
		</header>
	);
};

export default Navbar;
