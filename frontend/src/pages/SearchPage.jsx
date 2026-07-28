import { useState } from "react";
import { useContentStore } from "../store/content";
import Navbar from "../components/Navbar";
import { Film, Play, Search, Tv, User } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { ORIGINAL_IMG_BASE_URL } from "../utils/constants";
import { Link } from "react-router-dom";

const SearchPage = () => {
	const [activeTab, setActiveTab] = useState("movie");
	const [searchTerm, setSearchTerm] = useState("");

	const [results, setResults] = useState([]);
	const { setContentType } = useContentStore();

	const handleTabClick = (tab) => {
		setActiveTab(tab);
		tab === "movie" ? setContentType("movie") : setContentType("tv");
		setResults([]);
	};

	const handleSearch = async (e) => {
		e.preventDefault();
		if (!searchTerm.trim()) return;
		try {
			const res = await axios.get(`/api/v1/search/${activeTab}/${searchTerm}`);
			setResults(res.data.content);
		} catch (error) {
			if (error.response?.status === 404) {
				toast.error("Nothing found, make sure you are searching under the right category");
			} else {
				toast.error("An error occurred, please try again later");
			}
		}
	};

	return (
		<div className='bg-[#0a0a0d] min-h-screen text-white pt-24 pb-16'>
			<Navbar />
			<div className='max-w-6xl mx-auto px-4 py-6'>

				{/* Category selector pills */}
				<div className='flex justify-center gap-2 mb-8 bg-white/5 p-1.5 rounded-full border border-white/10 max-w-md mx-auto backdrop-blur-md'>
					<button
						className={`flex-1 py-2 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
							activeTab === "movie"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-400 hover:text-white hover:bg-white/5"
						}`}
						onClick={() => handleTabClick("movie")}
					>
						<Film className='size-4' /> Movies
					</button>
					<button
						className={`flex-1 py-2 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
							activeTab === "tv"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-400 hover:text-white hover:bg-white/5"
						}`}
						onClick={() => handleTabClick("tv")}
					>
						<Tv className='size-4' /> TV Shows
					</button>
					<button
						className={`flex-1 py-2 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
							activeTab === "person"
								? "bg-[#E50914] text-white shadow-lg shadow-red-600/30"
								: "text-gray-400 hover:text-white hover:bg-white/5"
						}`}
						onClick={() => handleTabClick("person")}
					>
						<User className='size-4' /> Actor
					</button>
				</div>

				{/* Search bar input */}
				<form className='flex gap-3 items-center mb-12 max-w-2xl mx-auto relative' onSubmit={handleSearch}>
					<div className='relative w-full'>
						<input
							type='text'
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder={`Search for a ${activeTab === "movie" ? "Movie" : activeTab === "tv" ? "TV Show" : "Person / Actor"}...`}
							className='w-full py-3.5 pl-12 pr-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 backdrop-blur-md transition-all text-base'
						/>
						<Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 size-5' />
					</div>
					<button className='bg-[#E50914] hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 flex-shrink-0'>
						<Search className='size-5' /> Search
					</button>
				</form>

				{/* Search Results */}
				<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5'>
					{results.map((result) => {
						if (!result.poster_path && !result.profile_path) return null;

						return (
							<div
								key={result.id}
								className='glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-red-600/40 transition-all duration-300 hover:-translate-y-2 shadow-xl group'
							>
								{activeTab === "person" ? (
									<div className='flex flex-col items-center p-3'>
										<img
											src={ORIGINAL_IMG_BASE_URL + result.profile_path}
											alt={result.name}
											className='h-64 w-full object-cover rounded-xl shadow-md'
										/>
										<h2 className='mt-3 text-base font-bold text-center text-white truncate w-full group-hover:text-red-400 transition-colors'>
											{result.name}
										</h2>
									</div>
								) : (
									<Link
										to={"/watch/" + result.id}
										onClick={() => setContentType(activeTab)}
										className='block relative overflow-hidden'
									>
										<div className='relative aspect-[2/3] overflow-hidden'>
											<img
												src={ORIGINAL_IMG_BASE_URL + result.poster_path}
												alt={result.title || result.name}
												className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
											/>
											<div className='absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity' />

											<div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]'>
												<div className='w-12 h-12 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-lg shadow-red-600/50 transform group-hover:scale-110 transition-transform'>
													<Play className='size-5 fill-white ml-0.5' />
												</div>
											</div>
										</div>
										<div className='p-3 bg-[#14141c]'>
											<h2 className='text-sm font-semibold text-white truncate group-hover:text-red-400 transition-colors'>
												{result.title || result.name}
											</h2>
										</div>
									</Link>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};
export default SearchPage;
