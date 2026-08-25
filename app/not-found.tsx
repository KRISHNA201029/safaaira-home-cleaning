import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center bg-white p-8 rounded-2xl border border-slate-200 shadow-xl space-y-6">
        <div className="w-16 h-16 bg-blue-50 text-[#0B1E3D] rounded-full flex items-center justify-center mx-auto text-2xl font-black">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#0B1E3D]">Page Not Found</h1>
          <p className="text-sm text-slate-600">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-[#0B1E3D] text-white font-bold text-sm shadow-md hover:bg-[#152e5a] transition-colors"
        >
          <Home className="w-4 h-4 text-amber-400" />
          <span>Back to Safaaira Home</span>
        </Link>
      </div>
    </div>
  );
}
