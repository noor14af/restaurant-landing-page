import React from 'react'
import chef1 from '../../assets/images/chef1.jpg'
import chef2 from '../../assets/images/chef2.jpg'
import chef3 from '../../assets/images/chef3.jpg'
import chef4 from '../../assets/images/chef4.jpg'
function Chefs() {
    return (
        <section className="bg-white py-24" id="Chefs">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
                        Our Team
                    </span>

                    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
                        Meet Our
                        <span className="text-red-600"> Master Chefs</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
                        Passionate chefs creating delicious dishes with fresh ingredients and
                        years of culinary experience.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {/* Card 1 */}
                    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                        <div className="overflow-hidden">
                            <img
                                src={chef1}
                                alt=""
                                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="p-6 text-center">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Chef David
                            </h3>

                            <p className="mt-2 text-red-600 font-medium">
                                Head Chef
                            </p>

                            <p className="mt-4 text-gray-600">
                                Expert in Italian and Continental cuisine.
                            </p>
                        </div>

                    </div>

                    {/* Card 2 */}

                    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                        <div className="overflow-hidden">
                            <img
                                src={chef2}
                                alt=""
                                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="p-6 text-center">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Chef Maria
                            </h3>

                            <p className="mt-2 text-red-600 font-medium">
                                Pastry Chef
                            </p>

                            <p className="mt-4 text-gray-600">
                                Creating desserts that everyone loves.
                            </p>
                        </div>

                    </div>

                    {/* Card 3 */}

                    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                        <div className="overflow-hidden">
                            <img
                                src={chef3}
                                alt=""
                                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="p-6 text-center">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Chef Alex
                            </h3>

                            <p className="mt-2 text-red-600 font-medium">
                                BBQ Specialist
                            </p>

                            <p className="mt-4 text-gray-600">
                                Master of grilled food and smoky flavors.
                            </p>
                        </div>

                    </div>

                    {/* Card 4 */}

                    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                        <div className="overflow-hidden">
                            <img
                                src={chef4}
                                alt=""
                                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="p-6 text-center">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Chef Emma
                            </h3>

                            <p className="mt-2 text-red-600 font-medium">
                                Dessert Chef
                            </p>

                            <p className="mt-4 text-gray-600">
                                Sweet creations with premium ingredients.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default Chefs