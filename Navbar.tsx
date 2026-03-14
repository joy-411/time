import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-b border-border z-50">
      <div className="h-full px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-heading font-bold text-lg">T</span>
          </div>
          <span className="font-heading font-semibold text-xl text-text-primary">
            Timebook
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary hidden sm:block">
            欢迎使用 AI 日记
          </span>
        </div>
      </div>
    </nav>
  );
}
