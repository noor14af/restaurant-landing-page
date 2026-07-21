
import customer3 from "../../assets/images/customer3.jpg";
import { FaStar } from "react-icons/fa";

function Testimonials() {
    return (
        <section className="bg-[#FFF8F0] py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="mb-16 text-center">
                    <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
                        Testimonials
                    </span>

                    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
                        What Our Customers Say
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
                        We love serving our customers with delicious food and memorable
                        dining experiences.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* Card 1 */}
                    <div className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                        <div className="mb-5 flex text-yellow-400">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>

                        <p className="leading-8 text-gray-600">
                            "The food was absolutely amazing! Every dish was fresh and full
                            of flavor. Highly recommended."
                        </p>

                        <div className="mt-8 flex items-center gap-4">
                            <img
                                src={customer3}
                                alt="Customer"
                                className="h-16 w-16 rounded-full object-cover"
                            />

                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Sarah Johnson
                                </h3>

                                <p className="text-gray-500">
                                    Food Blogger
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                        <div className="mb-5 flex text-yellow-400">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>

                        <p className="leading-8 text-gray-600">
                            "Excellent service and delicious meals. The restaurant atmosphere
                            is beautiful."
                        </p>

                        <div className="mt-8 flex items-center gap-4">
                            <img
                                src={customer3}
                                alt="Customer"
                                className="h-16 w-16 rounded-full object-cover"
                            />

                            <div>
                                <h3 className="font-bold text-gray-900">
                                    David Smith
                                </h3>

                                <p className="text-gray-500">
                                    Customer
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                        <div className="mb-5 flex text-yellow-400">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>

                        <p className="leading-8 text-gray-600">
                            "One of the best restaurants I've visited. Amazing taste and
                            friendly staff."
                        </p>

                        <div className="mt-8 flex items-center gap-4">
                            <img
                                src={customer3}
                                alt="Customer"
                                className="h-16 w-16 rounded-full object-cover"
                            />

                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Emma Wilson
                                </h3>

                                <p className="text-gray-500">
                                    Customer
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;