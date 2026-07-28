import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useContentStore } from "../store/content";
import axios from "axios";
import Navbar from "../components/Navbar";
import { ChevronLeft, ChevronRight, Film, Play, Star } from "lucide-react";
import ReactPlayer from "react-player";
import { ORIGINAL_IMG_BASE_URL, SMALL_IMG_BASE_URL } from "../utils/constants";
import { formatReleaseDate } from "../utils/dateFunction";
import WatchPageSkeleton from "../components/skeletons/WatchPageSkeleton";

const WatchPage = () => {
	const { id } = useParams();
	const [trailers, setTrailers] = useState([]);
	const [currentTrailerIdx, setCurrentTrailerIdx] = useState(0);
	const [loading, setLoading] = useState(true);
	const [content, setContent] = useState({});
	const [similarContent, setSimilarContent] = useState([]);
	const { contentType } = useContentStore();

	const sliderRef = useRef(null);

	useEffect(() => {
		const getTrailers = async () => {
			try {
				const res = await axios.get(`/api/v1/${contentType}/${id}/trailers`);
				setTrailers(res.data.trailers);
			} catch (error) {
				if (error.message.includes("404")) {
					setTrailers([]);
				}
			}
		};

		getTrailers();
	}, [contentType, id]);

	useEffect(() => {
		const getSimilarContent = async () => {
			try {
				const res = await axios.get(`/api/v1/${contentType}/${id}/similar`);
				setSimilarContent(res.data.similar);
			} catch (error) {
				if (error.message.includes("404")) {
					setSimilarContent([]);
				}
			}
		};

		getSimilarContent();
	}, [contentType, id]);

	useEffect(() => {
		const getContentDetails = async () => {
			try {
				const res = await axios.get(`/api/v1/${contentType}/${id}/details`);
				setContent(res.data.content);
			} catch (error) {
				if (error.message.includes("404")) {
					setContent(null);
				}
			} finally {
				setLoading(false);
			}
		};

		getContentDetails();
	}, [contentType, id]);

	const handleNext = () => {
		if (currentTrailerIdx < trailers.length - 1) setCurrentTrailerIdx(currentTrailerIdx + 1);
	};
	const handlePrev = () => {
		if (currentTrailerIdx > 0) setCurrentTrailerIdx(currentTrailerIdx - 1);
	};

	const scrollLeft = () => {
		if (sliderRef.current) sliderRef.current.scrollBy({ left: -sliderRef.current.offsetWidth * 0.75, behavior: "smooth" });
	};
	const scrollRight = () => {
		if (sliderRef.current) sliderRef.current.scrollBy({ left: sliderRef.current.offsetWidth * 0.75, behavior: "smooth" });
	};

	if (loading)
		return (
			<div className='min-h-screen bg-[#0a0a0d] p-10 pt-28'>
				<WatchPageSkeleton />
			</div>
		);

	if (!content) {
		return (
			<div className='bg-[#0a0a0d] text-white min-h-screen pt-24'>
				<div className='max-w-6xl mx-auto px-4'>
					<Navbar />
					<div className='text-center mx-auto px-4 py-16 mt-20 glass-card rounded-2xl border border-white/10 max-w-lg'>
						<Film className='size-16 text-[#E50914] mx-auto mb-4' />
						<h2 className='text-3xl font-bold text-white mb-2'>Content Not Found</h2>
						<p className='text-gray-400 text-sm mb-6'>
							The movie or show you are looking for does not exist or has been removed.
						</p>
						<Link
							to='/'
							className='inline-flex items-center px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-red-700 text-white font-semibold shadow-lg shadow-red-600/30 transition-all'
						>
							Back to Home
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='bg-[#0a0a0d] min-h-screen text-white pt-24 pb-16'>
			<div className='max-w-6xl mx-auto px-4'>
				<Navbar />

				{/* Trailer Controls */}
				{trailers.length > 0 && (
					<div className='flex justify-between items-center mb-4 max-w-5xl mx-auto'>
						<div className='flex items-center gap-2 text-sm text-gray-400 font-medium'>
							<span className='w-2 h-2 rounded-full bg-red-600 animate-pulse' />
							Trailer {currentTrailerIdx + 1} of {trailers.length}
						</div>

						<div className='flex items-center gap-2'>
							<button
								className={`p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-all ${
									currentTrailerIdx === 0 ? "opacity-40 cursor-not-allowed" : ""
								}`}
								disabled={currentTrailerIdx === 0}
								onClick={handlePrev}
								title='Previous trailer'
							>
								<ChevronLeft size={20} />
							</button>

							<button
								className={`p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-all ${
									currentTrailerIdx === trailers.length - 1 ? "opacity-40 cursor-not-allowed" : ""
								}`}
								disabled={currentTrailerIdx === trailers.length - 1}
								onClick={handleNext}
								title='Next trailer'
							>
								<ChevronRight size={20} />
							</button>
						</div>
					</div>
				)}

				{/* Theater Video Player */}
				<div className='aspect-video mb-12 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-black'>
					{trailers.length > 0 && (
						<ReactPlayer
							controls={true}
							width={"100%"}
							height={"100%"}
							className='mx-auto'
							url={`https://www.youtube.com/watch?v=${trailers[currentTrailerIdx].key}`}
						/>
					)}

					{trailers?.length === 0 && (
						<div className='flex flex-col items-center justify-center h-full p-8 text-center bg-white/5'>
							<Film className='size-12 text-gray-500 mb-3' />
							<h3 className='text-lg font-semibold text-gray-300'>
								No trailers available for{" "}
								<span className='text-red-500 font-bold'>{content?.title || content?.name}</span>
							</h3>
						</div>
					)}
				</div>

				{/* Movie Details Grid */}
				<div className='glass-card p-6 md:p-10 rounded-3xl border border-white/10 max-w-5xl mx-auto mb-16 shadow-2xl flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-12'>
					<div className='flex-1'>
						<h1 className='text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight'>
							{content?.title || content?.name}
						</h1>

						<div className='flex flex-wrap items-center gap-3 mt-4 text-sm font-medium'>
							<span className='px-3 py-1 rounded-lg bg-white/10 border border-white/10 text-gray-200'>
								{formatReleaseDate(content?.release_date || content?.first_air_date)}
							</span>
							<span
								className={`px-3 py-1 rounded-lg font-semibold border ${
									content?.adult
										? "bg-red-600/20 text-red-400 border-red-500/30"
										: "bg-emerald-600/20 text-emerald-400 border-emerald-500/30"
								}`}
							>
								{content?.adult ? "18+" : "PG-13"}
							</span>
							{content?.vote_average > 0 && (
								<span className='px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 font-semibold'>
									<Star className='size-3.5 fill-amber-300' /> {content?.vote_average?.toFixed(1)} / 10
								</span>
							)}
						</div>

						<p className='mt-6 text-base md:text-lg text-gray-300 leading-relaxed font-normal'>
							{content?.overview}
						</p>
					</div>

					<div className='flex-shrink-0 w-60 md:w-72 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10 hover:ring-red-600/40 transition-all duration-300 transform hover:scale-105'>
						<img
							src={ORIGINAL_IMG_BASE_URL + content?.poster_path}
							alt={content?.title || content?.name}
							className='w-full h-auto object-cover'
						/>
					</div>
				</div>

				{/* Similar Content Slider */}
				{similarContent.length > 0 && (
					<div className='max-w-5xl mx-auto relative group/similar'>
						<div className='flex items-center gap-3 mb-6'>
							<div className='w-1.5 h-6 bg-[#E50914] rounded-full' />
							<h3 className='text-2xl font-bold text-white tracking-tight'>Similar Movies & Shows</h3>
						</div>

						<div className='flex overflow-x-scroll scrollbar-hide gap-4 pb-4 scroll-smooth' ref={sliderRef}>
							{similarContent.map((item) => {
								if (item.poster_path === null) return null;
								return (
									<Link
										key={item.id}
										to={`/watch/${item.id}`}
										className='min-w-[180px] w-48 flex-none rounded-2xl overflow-hidden glass-card border border-white/10 hover:border-red-600/40 transition-all duration-300 transform hover:-translate-y-1.5 shadow-lg group/item'
									>
										<div className='aspect-[2/3] overflow-hidden relative'>
											<img
												src={SMALL_IMG_BASE_URL + item.poster_path}
												alt={item.title || item.name}
												className='w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-110'
											/>
											<div className='absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover/item:opacity-40 transition-opacity' />

											<div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]'>
												<div className='w-10 h-10 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-lg shadow-red-600/50 transform group-hover/item:scale-110 transition-transform'>
													<Play className='size-4 fill-white ml-0.5' />
												</div>
											</div>
										</div>
										<div className='p-3 bg-[#14141c]'>
											<h4 className='text-sm font-semibold text-white truncate group-hover/item:text-red-400 transition-colors'>
												{item.title || item.name}
											</h4>
										</div>
									</Link>
								);
							})}
						</div>

						<button
							className='absolute top-1/2 -translate-y-1/2 -left-3 flex items-center justify-center size-10 rounded-full bg-black/80 border border-white/20 text-white z-10 shadow-2xl backdrop-blur-md opacity-0 group-hover/similar:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-[#E50914]'
							onClick={scrollLeft}
						>
							<ChevronLeft size={20} />
						</button>

						<button
							className='absolute top-1/2 -translate-y-1/2 -right-3 flex items-center justify-center size-10 rounded-full bg-black/80 border border-white/20 text-white z-10 shadow-2xl backdrop-blur-md opacity-0 group-hover/similar:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-[#E50914]'
							onClick={scrollRight}
						>
							<ChevronRight size={20} />
						</button>
					</div>
				)}
			</div>
		</div>
	);
};
export default WatchPage;
