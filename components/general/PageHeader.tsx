import Link from "next/link";
import Image from "next/image";

export function PageHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo.png"
            alt="Where's My Path Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-blue-600">
            Where&apos;s My Path?
          </span>
        </Link>
        <nav className="hidden space-x-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>
          <Link
            href="/assessment"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Find My Path
          </Link>
          <Link
            href="/jobs"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Government Jobs
          </Link>
          <Link
            href="/student-assistant"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Student Assistant
          </Link>
          <Link
            href="/programs"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Programs
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
