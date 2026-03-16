export default function Loading() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      {/* Navbar skeleton */}
      <div
        className="fixed top-0 h-16 w-full flex items-center px-6 gap-8 z-50"
        style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}
      >
        <div
          className="w-28 h-6 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--bg-card-2)' }}
        />
        <div className="hidden lg:flex gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-16 h-4 rounded animate-pulse"
              style={{ backgroundColor: 'var(--bg-card-2)' }}
            />
          ))}
        </div>
        <div
          className="ml-auto w-28 h-9 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--bg-card-2)' }}
        />
      </div>

      {/* Hero skeleton */}
      <div className="pt-40 pb-24 flex flex-col items-center text-center gap-6 px-4">
        <div
          className="w-48 h-8 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--bg-card)' }}
        />
        <div
          className="w-64 h-14 rounded-xl animate-pulse"
          style={{ backgroundColor: 'var(--bg-card)' }}
        />
        <div
          className="w-80 h-14 rounded-xl animate-pulse"
          style={{ backgroundColor: 'var(--bg-card)' }}
        />
        <div
          className="w-72 h-5 rounded animate-pulse"
          style={{ backgroundColor: 'var(--bg-card)' }}
        />
        <div
          className="w-56 h-5 rounded animate-pulse"
          style={{ backgroundColor: 'var(--bg-card)' }}
        />
        <div className="flex gap-4 mt-2">
          <div
            className="w-36 h-12 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--bg-card)' }}
          />
          <div
            className="w-36 h-12 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--bg-card)' }}
          />
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-6 max-w-7xl mx-auto">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-64 rounded-2xl animate-pulse"
            style={{ backgroundColor: 'var(--bg-card)' }}
          />
        ))}
      </div>
    </div>
  )
}
