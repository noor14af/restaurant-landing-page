function Reservation() {
    return (
        <section className="bg-gradient-to-r from-red-600 to-red-500 py-24" id="reservation">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-red-600">
                        Book a Table
                    </span>

                    <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
                        Reserve Your Table
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-red-100">
                        Reserve your table now and enjoy a memorable dining experience
                        with your family and friends.
                    </p>
                </div>

                {/* Reservation Form */}
                <div className="mx-auto max-w-5xl rounded-3xl bg-white p-10 shadow-2xl">

                    <form className="grid grid-cols-1 gap-6 md:grid-cols-2">

                        {/* Name */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            />
                        </div>

                        {/* Guests */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Number of Guests
                            </label>

                            <select
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            >
                                <option>1 Person</option>
                                <option>2 Persons</option>
                                <option>3 Persons</option>
                                <option>4 Persons</option>
                                <option>5+ Persons</option>
                            </select>
                        </div>

                        {/* Date */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Reservation Date
                            </label>

                            <input
                                type="date"
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            />
                        </div>

                        {/* Time */}
                        <div>
                            <label className="mb-2 block font-semibold text-gray-700">
                                Reservation Time
                            </label>

                            <input
                                type="time"
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            />
                        </div>

                        {/* Message */}
                        <div className="md:col-span-2">
                            <label className="mb-2 block font-semibold text-gray-700">
                                Special Request
                            </label>

                            <textarea
                                rows={5}
                                placeholder="Write your message..."
                                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-red-600"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-red-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-red-700"
                            >
                                Book Now
                            </button>
                        </div>

                    </form>

                </div>
            </div>
        </section>
    );
}

export default Reservation;