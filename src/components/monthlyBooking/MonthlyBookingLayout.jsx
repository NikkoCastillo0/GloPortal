export default function MonthlyBookingLayout({ header, children }) {
  return (
    <div className="monthly-booking">
      {header}
      <main className="monthly-booking__main" aria-labelledby="monthly-booking-title">
        <div className="monthly-booking__container">
          <h1 id="monthly-booking-title" className="sr-only">
            Monthly Booking
          </h1>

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