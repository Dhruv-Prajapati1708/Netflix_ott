import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { Info, Play, Sparkles } from "lucide-react";
import useGetTrendingContent from "../../hooks/useGetTrendingContent";
import { MOVIE_CATEGORIES, ORIGINAL_IMG_BASE_URL, TV_CATEGORIES } from "../../utils/constants";
import { useContentStore } from "../../store/content";
import MovieSlider from "../../components/MovieSlider";
import { useState } from "react";

const HomeScreen = () => {
	const { trendingContent } = useGetTrendingContent();
	const { contentType } = useContentStore();
	const [imgLoading, setImgLoading] = useState(true);

	if (!trendingContent)
		return (
			<div className='min-h-screen bg-[#0a0a0d] text-white relative flex flex-col justify-center items-center'>
				<Navbar />
				<div className='absolute inset-0 bg-[#0a0a0d] shimmer' />
			</div>
		);

	return (
		<>
			<div className='relative min-h-[90vh] md:min-h-screen text-white flex flex-col justify-between overflow-hidden'>
				<Navbar />

				{/* Image loading shimmer fallback */}
				{imgLoading && (
					<div className='absolute inset-0 bg-[#0a0a0d] shimmer -z-10' />
				)}

				{/* Backdrop Image */}
				<img
					src={ORIGINAL_IMG_BASE_URL + trendingContent?.backdrop_path}
					alt='Hero img'
					className='absolute inset-0 w-full h-full object-cover -z-50 transition-opacity duration-1000 scale-105'
					onLoad={() => setImgLoading(false)}
				/>

				{/* Multi-layered Vignettes & Gradient Overlays */}
				<div className='absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/40 to-black/60 -z-40' />
				<div className='absolute inset-0 bg-gradient-to-r from-[#0a0a0d] via-[#0a0a0d]/60 to-transparent -z-40' />

				{/* Hero Content Container */}
				<div className='flex-1 flex flex-col justify-end pb-16 px-6 md:px-16 lg:px-24 pt-32 max-w-5xl z-10'>
					<div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md w-fit mb-4 text-xs font-semibold tracking-wide text-red-400 uppercase shadow-lg'>
						<Sparkles className='size-3.5 fill-red-400' /> Trending #1 {contentType === "movie" ? "Movie" : "TV Show"}
					</div>

					<h1 className='text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-2xl leading-none text-balance'>
						{trendingContent?.title || trendingContent?.name}
					</h1>

					<div className='flex flex-wrap items-center gap-3 mt-4 text-sm font-medium text-gray-300'>
						<span className='px-2.5 py-1 rounded-md bg-white/15 border border-white/20 text-white font-semibold backdrop-blur-sm'>
							{trendingContent?.release_date?.split("-")[0] || trendingContent?.first_air_date?.split("-")[0] || "2024"}
						</span>
						<span className='px-2.5 py-1 rounded-md bg-red-600/30 text-red-400 border border-red-500/30 font-semibold'>
							{trendingContent?.adult ? "18+" : "PG-13"}
						</span>
						<span className='px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'>
							Ultra HD 4K
						</span>
					</div>

					<p className='mt-4 text-base sm:text-lg text-gray-300/90 max-w-2xl line-clamp-3 leading-relaxed drop-shadow'>
						{trendingContent?.overview}
					</p>

					<div className='flex flex-wrap gap-4 mt-8'>
						<Link
							to={`/watch/${trendingContent?.id}`}
							className='bg-[#E50914] hover:bg-red-700 text-white font-bold py-3 px-7 rounded-xl flex items-center shadow-lg shadow-red-600/40 hover:shadow-red-600/60 transition-all duration-300 hover:scale-105 active:scale-95'
						>
							<Play className='size-5 mr-2.5 fill-white' />
							Play Now
						</Link>

						<Link
							to={`/watch/${trendingContent?.id}`}
							className='bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-7 rounded-xl flex items-center border border-white/15 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95'
						>
							<Info className='size-5 mr-2.5 text-gray-300' />
							More Info
						</Link>
					</div>
				</div>
			</div>

			{/* Category Row Sliders */}
			<div className='flex flex-col gap-8 bg-[#0a0a0d] py-12'>
				{contentType === "movie"
					? MOVIE_CATEGORIES.map((category) => <MovieSlider key={category} category={category} />)
					: TV_CATEGORIES.map((category) => <MovieSlider key={category} category={category} />)}
			</div>
		</>
	);
};
export default HomeScreen;
