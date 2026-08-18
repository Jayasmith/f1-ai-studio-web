export default function Footer() {
  return (
    <footer className="pt-32 pb-12 px-6">
      {/* Mission Statement */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-medium leading-[1.1] tracking-tight mb-8">
          We make products to celebrate and explore the history of video games with the respect it deserves.
        </h2>
        <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-zinc-200 transition-colors">
          All Products
        </button>
      </div>

      {/* Grid Image Placeholder */}
      <div className="relative w-full max-w-6xl mx-auto aspect-[21/9] mb-32 flex items-center justify-center border border-white/10 rounded-3xl bg-zinc-900/20 backdrop-blur-sm overflow-hidden">
        <div className="text-zinc-500 flex flex-col items-center">
          <span className="text-sm uppercase tracking-widest mb-2">Media Asset Container</span>
          <span className="text-xs text-zinc-600">Drop multi-colored console grid image here</span>
        </div>
      </div>

      {/* Footer Links & Newsletter */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-xs md:text-sm text-zinc-400 mb-24">
        {/* Logo Col */}
        <div className="col-span-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white fill-current"
          >
            <path d="M12 2L2 22H22L12 2ZM12 8L17 18H7L12 8Z" />
          </svg>
        </div>

        {/* Links Col 1 */}
        <div className="col-span-1 flex flex-col gap-3">
          <a href="#" className="hover:text-white transition-colors">Store</a>
          <a href="#" className="hover:text-white transition-colors">Pocket</a>
          <a href="#" className="hover:text-white transition-colors">Products</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
          <a href="#" className="hover:text-white transition-colors">Developer</a>
        </div>

        {/* Links Col 2 */}
        <div className="col-span-1 flex flex-col gap-3">
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Press</a>
          <a href="#" className="hover:text-white transition-colors">RSS</a>
        </div>

        {/* Newsletter Col */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <p className="leading-relaxed">Subscribe to our newsletter for the latest updates and news</p>
          <form className="flex border-b border-zinc-700 pb-2 relative">
            <input 
              type="email" 
              placeholder="E-Mail" 
              className="bg-transparent outline-none w-full text-white placeholder:text-zinc-600"
            />
            <button type="submit" className="text-white hover:text-brand-neon transition-colors font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
        <div className="flex gap-12">
          <span>Analogue</span>
          <span>All rights reserved.</span>
        </div>
        <div>
          <span>©2026</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
