export default function MonthlyBookingLayout({ header, children }) {
  return (
    <div className="monthly-booking">
      {header}
      <main className="monthly-booking__main" aria-labelledby="monthly-booking-title">
        <div className="monthly-booking__container">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <h1 id="monthly-booking-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Monthly Booking
            </h1>
            <a
              href="/customerportal"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#323232] px-6 py-3 font-semibold text-white hover:bg-black"
            >
              Return
            </a>
          </div>

          <section
            className="monthly-booking__calendar"
            aria-label="Monthly appointment calendar"
          >
            {children}
          </section>
        </div>
      </main>
    </div>
  )
}