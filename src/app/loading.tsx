export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6" aria-busy="true" aria-label="Loading events">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="skeleton h-8 w-64 !rounded-full" />
          <div className="skeleton mt-6 h-16 w-full" />
          <div className="skeleton mt-3 h-16 w-3/4" />
          <div className="skeleton mt-6 h-5 w-2/3" />
          <div className="mt-8 flex gap-3">
            <div className="skeleton h-14 w-44 !rounded-full" />
            <div className="skeleton h-14 w-40 !rounded-full" />
          </div>
        </div>
        <div className="skeleton mx-auto h-[400px] w-[290px] !rounded-3xl" />
      </div>
      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="overflow-hidden rounded-3xl ring-1 ring-line">
            <div className="skeleton aspect-[16/10] !rounded-none" />
            <div className="space-y-3 p-5">
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-1/2" />
              <div className="skeleton h-7 w-20 !rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
