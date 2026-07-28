import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { SMALL_IMG_BASE_URL } from "../utils/constants";
import { Clock, History, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

function formatDate(dateString) {
	const date = new Date(dateString);
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const month = monthNames[date.getUTCMonth()];
	const day = date.getUTCDate();
	const year = date.getUTCFullYear();
	return `${month} ${day}, ${year}`;
}

const SearchHistoryPage = () => {
	const [searchHistory, setSearchHistory] = useState([]);

	useEffect(() => {
		const getSearchHistory = async () => {
			try {
				const res = await axios.get(`/api/v1/search/history`);
				setSearchHistory(res.data.content);
			} catch (error) {
				setSearchHistory([]);
			}
		};
		getSearchHistory();
	}, []);

	const handleDelete = async (entry) => {
		try {
			await axios.delete(`/api/v1/search/history/${entry.id}`);
			setSearchHistory(searchHistory.filter((item) => item.id !== entry.id));
			toast.success("Removed from search history");
		} catch (error) {
			toast.error("Failed to delete search item");
		}
	};

	if (searchHistory?.length === 0) {
		return (
			<div className='bg-[#0a0a0d] min-h-screen text-white pt-24'>
				<Navbar />
				<div className='max-w-6xl mx-auto px-4 py-8'>
					<h1 className='text-3xl font-bold mb-8 tracking-tight flex items-center gap-3'>
						<History className='size-8 text-[#E50914]' /> Search History
					</h1>
					<div className='flex flex-col justify-center items-center h-80 rounded-2xl bg-white/5 border border-white/10 p-8 text-center'>
						<div className='w-16 h-16 rounded-full bg-red-600/10 border border-red-500/20 flex items-center justify-center mb-4 text-[#E50914]'>
							<Clock className='size-8' />
						</div>
						<h3 className='text-xl font-bold mb-2'>No search history found</h3>
						<p className='text-gray-400 max-w-md text-sm'>
							Items you search for will automatically appear here so you can easily jump back to them.
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='bg-[#0a0a0d] text-white min-h-screen pt-24'>
			<Navbar />

			<div className='max-w-6xl mx-auto px-4 py-8'>
				<div className='flex items-center justify-between mb-8'>
					<h1 className='text-3xl font-bold tracking-tight flex items-center gap-3'>
						<History className='size-8 text-[#E50914]' /> Search History
					</h1>
					<span className='text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10'>
						{searchHistory.length} {searchHistory.length === 1 ? "entry" : "entries"}
					</span>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4'>
					{searchHistory?.map((entry) => (
						<div
							key={entry.id}
							className='glass-card p-4 rounded-2xl flex items-center justify-between border border-white/10 hover:border-red-600/30 transition-all duration-300 shadow-lg group'
						>
							<div className='flex items-center gap-3.5 min-w-0'>
								<img
									src={SMALL_IMG_BASE_URL + entry.image}
									alt={entry.title}
									className='size-14 rounded-xl object-cover ring-2 ring-white/10 group-hover:ring-red-600/40 transition-all flex-shrink-0'
								/>
								<div className='flex flex-col min-w-0'>
									<span className='text-white font-semibold truncate group-hover:text-red-400 transition-colors'>
										{entry.title}
									</span>
									<span className='text-gray-400 text-xs flex items-center gap-1 mt-0.5'>
										<Clock className='size-3' /> {formatDate(entry.createdAt)}
									</span>
								</div>
							</div>

							<div className='flex items-center gap-3 flex-shrink-0 ml-2'>
								<span
									className={`py-1 px-3 rounded-full text-xs font-semibold uppercase tracking-wider ${
										entry.searchType === "movie"
											? "bg-red-600/20 text-red-400 border border-red-500/30"
											: entry.searchType === "tv"
											? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
											: "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30"
									}`}
								>
									{entry.searchType}
								</span>
								<button
									onClick={() => handleDelete(entry)}
									className='p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-colors'
									title='Remove from history'
								>
									<Trash2 className='size-4' />
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};
export default SearchHistoryPage;
