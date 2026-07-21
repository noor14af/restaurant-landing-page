import gallery1 from "../../assets/images/gallery1.jpg";
import gallery2 from "../../assets/images/gallery2.jpg";
import gallery3 from "../../assets/images/gallery3.jpg";
import gallery4 from "../../assets/images/gallery4.jpg";
import gallery5 from "../../assets/images/gallery5.jpg";
import gallery6 from "../../assets/images/gallery6.jpg";

function Gallery() {
    return (
        <section className="bg-white py-24" id="gallery">
            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
                        Our Gallery
                    </span>

                    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
                        Delicious Food Moments
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
                        Explore our delicious dishes and beautiful restaurant atmosphere.
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="group relative overflow-hidden rounded-3xl">
                        <img
                            src={gallery1}
                            alt="Gallery 1"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Delicious Pizza
                            </h3>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-3xl">
                        <img
                            src={gallery2}
                            alt="Gallery 2"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Fresh Burger
                            </h3>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-3xl">
                        <img
                            src={gallery3}
                            alt="Gallery 3"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Italian Pasta
                            </h3>
                        </div>
                    </div>

                    <div className="group relative  overflow-hidden rounded-3xl">
                        <img
                            src={gallery4}
                            alt="Gallery 4"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Healthy Salad
                            </h3>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-3xl">
                        <img
                            src={gallery5}
                            alt="Gallery 5"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Sweet Dessert
                            </h3>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-3xl">
                        <img
                            src={gallery6}
                            alt="Gallery 6"
                            className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                            <h3 className="text-2xl font-bold text-white">
                                Fine Dining
                            </h3>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Gallery;