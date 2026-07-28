import { useEffect, useRef, useState } from "react";
import { useContentStore } from "../store/content";
import axios from "axios";
import { Link } from "react-router-dom";
import { SMALL_IMG_BASE_URL } from "../utils/constants";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const MovieSlider = ({ category }) => {
	const { contentType } = useContentStore();
	const [content, setContent] = useState([]);
	const [showArrows, setShowArrows] = useState(false);

	const sliderRef = useRef(null);

	const formattedCategoryName =
		category.replaceAll("_", " ")[0].toUpperCase() + category.replaceAll("_", " ").slice(1);
	const formattedContentType = contentType === "movie" ? "Movies" : "TV Shows";

	useEffect(() => {
		const getContent = async () => {
			const res = await axios.get(`/api/v1/${contentType}/${category}`);
			setContent(res.data.content);
		};

		getContent();
	}, [contentType, category]);

	const scrollLeft = () => {
		if (sliderRef.current) {
			sliderRef.current.scrollBy({ left: -sliderRef.current.offsetWidth * 0.75, behavior: "smooth" });
		}
	};
	const scrollRight = () => {
		if (sliderRef.current) {
			sliderRef.current.scrollBy({ left: sliderRef.current.offsetWidth * 0.75, behavior: "smooth" });
		}
	};

	return (
		<div
			className='relative px-4 md:px-12 py-2 group/slider'
			onMouseEnter={() => setShowArrows(true)}
			onMouseLeave={() => setShowArrows(false)}
		>
			<div className='flex items-center gap-3 mb-4'>
				<div className='w-1.5 h-6 bg-[#E50914] rounded-full' />
				<h2 className='text-xl md:text-2xl font-bold tracking-tight text-white/90 group-hover/slider:text-white transition-colors'>
					{formattedCategoryName} <span className='text-gray-400 text-lg font-normal'>• {formattedContentType}</span>
				</h2>
			</div>

			<div className='relative'>
				<div className='flex space-x-4 overflow-x-scroll scrollbar-hide py-3 px-1 scroll-smooth' ref={sliderRef}>
					{content.map((item) => (
						<Link
							to={`/watch/${item.id}`}
							className='min-w-[220px] sm:min-w-[260px] md:min-w-[280px] relative group rounded-2xl overflow-hidden bg-white/5 border border-white/5 hover:border-red-600/40 transition-all duration-300 transform hover:-translate-y-1.5 shadow-lg hover:shadow-red-600/10'
							key={item.id}
						>
							<div className='aspect-video overflow-hidden relative'>
								<img
									src={SMALL_IMG_BASE_URL + item.backdrop_path}
									alt={item.title || item.name}
									className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
									loading='lazy'
								/>
								<div className='absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity' />

								<div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]'>
									<div className='w-12 h-12 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-lg shadow-red-600/50 transform group-hover:scale-110 transition-transform'>
										<Play className='size-5 fill-white ml-0.5' />
									</div>
								</div>
							</div>

							<div className='p-3.5 bg-[#14141c] flex flex-col justify-between'>
								<p className='text-sm md:text-base font-semibold text-white truncate group-hover:text-red-400 transition-colors'>
									{item.title || item.name}
								</p>
								<div className='flex items-center gap-2 mt-1'>
									<span className='text-xs font-semibold px-2 py-0.5 rounded bg-white/10 text-gray-300'>
										{item.release_date?.split("-")[0] || item.first_air_date?.split("-")[0] || "2024"}
									</span>
									<span className='text-xs font-semibold px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30'>
										{item.adult ? "18+" : "HD"}
									</span>
								</div>
							</div>
						</Link>
					))}
				</div>

				{showArrows && (
					<>
						<button
							className='absolute top-1/2 -translate-y-1/2 -left-2 md:left-2 flex items-center justify-center
							size-11 rounded-full bg-black/70 hover:bg-[#E50914] border border-white/20 text-white z-20 shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110'
							onClick={scrollLeft}
							aria-label='Scroll Left'
						>
							<ChevronLeft size={24} />
						</button>

						<button
							className='absolute top-1/2 -translate-y-1/2 -right-2 md:right-2 flex items-center justify-center
							size-11 rounded-full bg-black/70 hover:bg-[#E50914] border border-white/20 text-white z-20 shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110'
							onClick={scrollRight}
							aria-label='Scroll Right'
						>
							<ChevronRight size={24} />
						</button>
					</>
				)}
			</div>
		</div>
	);
};
export default MovieSlider;
