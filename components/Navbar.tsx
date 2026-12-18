import Link from "next/link";
import Button from "./ui/Button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100/50 shadow-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-xs group-hover:scale-105 transition-transform">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m-3-3h6"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            HOPE
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link
            href="#programme"
            className="hover:text-slate-900 transition-colors"
          >
            Programme
          </Link>
          <Link
            href="#journey"
            className="hover:text-slate-900 transition-colors"
          >
            12-Week Journey
          </Link>
          <Link
            href="#safeguarding"
            className="hover:text-slate-900 transition-colors"
          >
            Safeguarding
          </Link>
          <Link
            href="#fees"
            className="hover:text-slate-900 transition-colors"
          >
            Fees & Seats
          </Link>
        </nav>

        {/* Enroll CTA */}
        <div className="flex items-center gap-4">
          <Button href="#enroll" variant="primary" shape="pill" size="md">
            Enroll Now
          </Button>
        </div>
      </div>
    </header>
  );
}
