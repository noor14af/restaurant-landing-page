import { Link } from "react-router-dom";
import hero from "../../assets/images/hero.jpg";

function Hero() {
    return (
        <section
            id="home"
            className="bg-gradient-to-r from-[#FFF8F0] to-white py-20"
        >
            <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-14 px-6 md:flex-row">
                {/* Left Content */}
                <div className="max-w-2xl text-center md:text-left">
                    <span className="inline-block rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
                        🍽️ Welcome to The Special Table
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
                        Experience the
                        <span className="block text-red-600">
                            Taste of Perfection
                        </span>
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Discover delicious dishes crafted with fresh ingredients and served
                        with love. Whether it's a family dinner or a special celebration,
                        every meal is a memorable experience.
                    </p>

                    <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
                        <Link
                            to="#reservation"
                            className="rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-red-700"
                        >
                            Book a Table
                        </Link>

                        <Link
                            to="#menu"
                            className="rounded-full border-2 border-red-600 px-8 py-4 font-semibold text-red-600 transition duration-300 hover:bg-red-600 hover:text-white"
                        >
                            View Menu
                        </Link>
                    </div>
                </div>

                {/* Right Image */}
                <div className="flex justify-center">
                    <img
                        src={hero}
                        alt="Delicious Food"
                        className="w-full max-w-lg rounded-3xl shadow-2xl transition duration-500 hover:scale-105"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;