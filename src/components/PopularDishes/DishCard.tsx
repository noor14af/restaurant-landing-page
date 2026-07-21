
import { dishes } from "../../data/dishes"


function DishCard() {
    return (
        <section className="bg-gradient-to-br from-[#FFF8F0] via-[#FFFDF9] to-white py-20">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="text-center">
                    <p className="text-red-600 font-semibold">
                        Our Menu
                    </p>

                    <h2 className="mt-3 text-4xl font-bold text-gray-900">
                        Popular Dishes
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Discover our most loved meals.
                    </p>
                </div>

                {/* Cards */}
                <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {/* Card */}
                    {dishes.map((data, index) => {
                        return <div key={index} className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl" >
                            <img
                                src={data.image}
                                alt="dish"
                                className="h-60 w-full object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    {data.name}
                                </h3>

                                <p className="mt-2 text-gray-500">
                                    {data.desc}
                                </p>

                                <div className="mt-5 flex items-center justify-between">
                                    <span className="text-2xl font-bold text-red-600">
                                        {data.price}
                                    </span>

                                    <button className="rounded-full bg-red-600 px-5 py-2 text-white transition hover:bg-red-700">
                                        Order Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    })}




                </div>
            </div>
        </section >
    )
}

export default DishCard

