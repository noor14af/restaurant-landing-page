import {
    FaLeaf,
    FaUserCheck,
    FaTruckFast,
    FaAward,
    FaUsers,
    FaPizzaSlice,
    FaStar,
} from "react-icons/fa6";

function WhyChooseUs() {
    return (
        <section className="bg-gradient-to-r from-[#FFF8F0] to-white py-24">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
                        Why Choose Us
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-gray-900 md:text-5xl">
                        Why People Love
                        <span className="block text-red-600">
                            The Special Table
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        We provide delicious food, premium ingredients and unforgettable
                        dining experiences for every customer.
                    </p>
                </div>

                {/* Feature Cards */}

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
                        <FaLeaf className="mx-auto text-5xl text-red-600" />
                        <h3 className="mt-5 text-2xl font-semibold">
                            Fresh Ingredients
                        </h3>
                        <p className="mt-3 text-gray-600">
                            We use fresh vegetables and premium ingredients every day.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
                        <FaUserCheck className="mx-auto text-5xl text-red-600" />
                        <h3 className="mt-5 text-2xl font-semibold">
                            Expert Chefs
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Our experienced chefs prepare every meal with passion.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
                        <FaTruckFast className="mx-auto text-5xl text-red-600" />
                        <h3 className="mt-5 text-2xl font-semibold">
                            Fast Delivery
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Get hot and delicious food delivered quickly to your door.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
                        <FaAward className="mx-auto text-5xl text-red-600" />
                        <h3 className="mt-5 text-2xl font-semibold">
                            Best Quality
                        </h3>
                        <p className="mt-3 text-gray-600">
                            We never compromise on quality and customer satisfaction.
                        </p>
                    </div>

                </div>

                {/* Statistics */}

                <div className="mt-24 rounded-3xl bg-red-600 px-8 py-14 text-white shadow-2xl">

                    <div className="grid grid-cols-2 gap-10 text-center lg:grid-cols-4">

                        <div>
                            <FaUsers className="mx-auto text-5xl" />
                            <h3 className="mt-4 text-4xl font-bold">
                                25K+
                            </h3>
                            <p className="mt-2 text-lg">
                                Happy Customers
                            </p>
                        </div>

                        <div>
                            <FaPizzaSlice className="mx-auto text-5xl" />
                            <h3 className="mt-4 text-4xl font-bold">
                                100+
                            </h3>
                            <p className="mt-2 text-lg">
                                Food Items
                            </p>
                        </div>

                        <div>
                            <FaAward className="mx-auto text-5xl" />
                            <h3 className="mt-4 text-4xl font-bold">
                                15+
                            </h3>
                            <p className="mt-2 text-lg">
                                Years Experience
                            </p>
                        </div>

                        <div>
                            <FaStar className="mx-auto text-5xl" />
                            <h3 className="mt-4 text-4xl font-bold">
                                4.9★
                            </h3>
                            <p className="mt-2 text-lg">
                                Customer Rating
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default WhyChooseUs;