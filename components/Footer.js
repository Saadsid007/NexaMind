const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-gray-400 py-6 border-t border-slate-800 text-center text-sm">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-medium text-gray-300">
          &copy; {new Date().getFullYear()} <span className="text-white font-semibold">NexaMind Technologies</span>. All Rights Reserved.
        </p>
        <p className="text-gray-400">
          Design by{" "}
          <a
            href="https://www.growthtechnos.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-4 decoration-blue-500/50 hover:decoration-blue-400 transition-all"
          >
            GrowthTechnos
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;