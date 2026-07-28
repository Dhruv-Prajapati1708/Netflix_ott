import { Link } from "react-router-dom";

const NotFoundPage = () => {
	return (
		<div
			className='min-h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative'
			style={{ backgroundImage: `url('/404.png')` }}
		>
			<header className='absolute top-0 left-0 p-6 glass-nav w-full z-10'>
				<Link to={"/"} className='transition-transform hover:scale-105 inline-block'>
					<img src='/netflix-logo.png' alt='Netflix' className='h-8' />
				</Link>
			</header>
			<div className='absolute inset-0 bg-[#0a0a0d]/75 backdrop-blur-sm -z-0' />
			<main className='text-center error-page--content z-10 px-6 max-w-xl glass-card p-10 rounded-3xl border border-white/10 shadow-2xl'>
				<h1 className='text-5xl sm:text-6xl font-extrabold mb-4 text-white tracking-tight'>Lost your way?</h1>
				<p className='mb-8 text-base sm:text-lg text-gray-300 leading-relaxed'>
					Sorry, we can't find that page. You'll find lots to explore on the home page.
				</p>
				<Link
					to={"/"}
					className='inline-block bg-[#E50914] hover:bg-red-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105 active:scale-95'
				>
					Netflix Home
				</Link>
			</main>
		</div>
	);
};
export default NotFoundPage;
