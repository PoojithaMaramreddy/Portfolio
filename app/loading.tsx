import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-0.5 animate-spin">
        <div className="w-full h-full bg-gray-950 rounded-[14px]" />
      </div>
    </div>
  );
}
