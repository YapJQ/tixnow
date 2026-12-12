export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-6" aria-busy="true" aria-label="Loading event">
      <div className="skeleton h-5 w-24" />
      <div className="skeleton mt-4 h-[260px] !rounded-[2rem] sm:h-[340px]" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="skeleton h-14 w-4/5" />
          <div className="skeleton mt-3 h-14 w-1/2" />
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-20" />
            ))}
          </div>
          <div className="skeleton mt-10 h-4 w-full" />
          <div className="skeleton mt-3 h-4 w-11/12" />
          <div className="skeleton mt-3 h-4 w-2/3" />
        </div>
        <div className="skeleton h-[420px] !rounded-3xl" />
      </div>
    </div>
  );
}
