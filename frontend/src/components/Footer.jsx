const Footer = () => {
	return (
		<footer className='py-8 px-6 bg-[#07070a] text-gray-400 border-t border-white/5'>
			<div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm'>
				<div className='flex items-center gap-2'>
					<img src='/netflix-logo.png' alt='Netflix' className='h-5 opacity-70' />
					<span>&copy; {new Date().getFullYear()} Netflix Clone. All rights reserved.</span>
				</div>
				<p className='text-center md:text-right text-gray-500'>
					Designed & Built for an immersive streaming experience.
				</p>
			</div>
		</footer>
	);
};
export default Footer;
