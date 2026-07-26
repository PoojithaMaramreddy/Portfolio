import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-0.5 shadow-2xl shadow-purple-500/20 mb-6">
        <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center font-bold text-2xl text-purple-400">
          404
        </div>
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Page Not Found</h1>
      <p className="text-gray-400 text-sm max-w-md mb-8">
        The dataset or page you are requesting could not be located in Poojitha Maramreddy&apos;s portfolio index.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-xs text-white bg-purple-600 hover:bg-purple-500 rounded-xl shadow-lg shadow-purple-600/30 transition-all hover:scale-105"
      >
        <Home className="w-4 h-4" />
        Return to Home Portfolio
      </Link>
    </div>
  );
}
