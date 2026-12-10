export default function ViewVehicle() {
    return (
        <div className="min-h-svh bg-[#f4f1ef] text-[#242424]">
            <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">View Vehicle</h1>
                    <a
                        href="/customerportal"
                        className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#323232] px-6 py-3 font-semibold text-white hover:bg-black"
                    >
                        Return
                    </a>
                </div>
                <div className="rounded-2xl border border-[#e1deda] bg-white p-5 shadow-sm sm:p-8">
                    <p className="mb-6">This is the View Vehicle Page !</p>
                    <a
                        href="/addvehicle"
                        className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#323232] px-6 py-3 font-semibold text-white hover:bg-black"
                    >
                        Add vehicle
                    </a>
                </div>
            </main>
        </div>
    )
}