import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-semibold">Where&apos;s My Path?</h3>
            <p className="text-sm text-gray-600">
              Government Career Launchpad for Youth
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/assessment"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Find My Path
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-blue-600"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/jobs"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Government Jobs
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Programs & Grants
                </Link>
              </li>
              <li>
                <Link
                  href="/student-assistant"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Student Assistant Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2024 Where&apos;s My Path?. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
