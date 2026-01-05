export default function Footer() {
  return (
    <footer className="flex items-center justify-between px-6 py-4 bg-[#F4F5FA]">
      <div className="text-base" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
        © 2022, Made with <span className="text-red-500">❤️</span> by{' '}
        <span className="text-[#9155FD]">ThemeSelection</span>
      </div>
      <div className="flex gap-4 text-base text-[#9155FD]">
        <a href="#" className="hover:underline">
          License
        </a>
        <a href="#" className="hover:underline">
          More Themes
        </a>
        <a href="#" className="hover:underline">
          Documentation
        </a>
        <a href="#" className="hover:underline">
          Support
        </a>
      </div>
    </footer>
  );
}
