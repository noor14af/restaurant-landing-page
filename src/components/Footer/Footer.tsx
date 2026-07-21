import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white">

            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">

                {/* Logo */}
                <div>
                    <h2 className="text-3xl font-bold text-red-500">
                        The Special Table
                    </h2>

                    <p className="mt-5 text-gray-400 leading-8">
                        Experience delicious food, premium quality ingredients,
                        and unforgettable dining moments with your family.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-6 text-xl font-semibold">
                        Quick Links
                    </h3>

                    <ul className="space-y-4 text-gray-400">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Menu</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Gallery</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                {/* Opening Hours */}
                <div>
                    <h3 className="mb-6 text-xl font-semibold">
                        Opening Hours
                    </h3>

                    <ul className="space-y-4 text-gray-400">
                        <li>Monday - Friday</li>
                        <li>10:00 AM - 10:00 PM</li>
                        <li>Saturday - Sunday</li>
                        <li>09:00 AM - 11:00 PM</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>

                    <h3 className="mb-6 text-xl font-semibold">
                        Newsletter
                    </h3>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="mb-4 w-full rounded-xl px-4 py-3 text-black outline-none"
                    />

                    <button className="w-full rounded-xl bg-red-600 py-3 font-semibold transition hover:bg-red-700">
                        Subscribe
                    </button>

                    <div className="mt-8 flex gap-4">

                        <div className="rounded-full bg-red-600 p-3 transition hover:bg-red-700 cursor-pointer">
                            <FaFacebookF />
                        </div>

                        <div className="rounded-full bg-red-600 p-3 transition hover:bg-red-700 cursor-pointer">
                            <FaInstagram />
                        </div>

                        <div className="rounded-full bg-red-600 p-3 transition hover:bg-red-700 cursor-pointer">
                            <FaTwitter />
                        </div>

                        <div className="rounded-full bg-red-600 p-3 transition hover:bg-red-700 cursor-pointer">
                            <FaYoutube />
                        </div>

                    </div>

                </div>

            </div>

            <div className="border-t border-gray-700 py-6 text-center text-gray-400">
                © 2026 The Special Table. All Rights Reserved.
            </div>

        </footer>
    );
}

export default Footer;