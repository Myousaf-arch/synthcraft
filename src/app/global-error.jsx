'use client';

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body className="bg-[#07070a] text-white flex min-h-screen items-center justify-center p-6">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Something went wrong</h2>
          <button
            onClick={() => reset()}
            className="px-4 py-2 rounded-lg bg-white text-black text-sm font-semibold"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}