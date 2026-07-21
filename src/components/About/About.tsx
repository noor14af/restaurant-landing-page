import { FaLeaf, FaStar, FaUserCheck } from "react-icons/fa"
import { FaTruckFast } from "react-icons/fa6"
import aboutImg from '../../assets/images/about.jpg'

function About() {
  return (
    <section className="bg-white py-24"  id="about">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row">
        {/* Left Image */}
        <div className="w-full lg:w-[48%]">
          <img
            src={aboutImg}
            alt="About Restaurant"
            className="h-[600px] w-full rounded-3xl object-cover shadow-2xl"
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2">
          <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
            About Us
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            We Serve Delicious Food with
            <span className="block text-red-600">
              Love & Passion
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            At The Special Table, we believe great food brings people
            together. Our chefs prepare every meal using fresh ingredients,
            authentic recipes, and a passion for unforgettable taste.
          </p>

          {/* Features */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border p-5 transition hover:-translate-y-2 hover:border-red-500 hover:shadow-xl">
              <FaLeaf className="text-3xl text-red-600" />
              <h3 className="mt-3 text-xl font-semibold">
                Fresh Ingredients
              </h3>
              <p className="mt-2 text-gray-600">
                Premium quality vegetables and fresh spices every day.
              </p>
            </div>

            <div className="rounded-2xl border p-5 transition hover:-translate-y-2 hover:border-red-500 hover:shadow-xl">
              <FaUserCheck className="text-3xl text-red-600" />
              <h3 className="mt-3 text-xl font-semibold">
                Expert Chefs
              </h3>
              <p className="mt-2 text-gray-600">
                Experienced chefs creating delicious dishes with care.
              </p>
            </div>

            <div className="rounded-2xl border p-5 transition hover:-translate-y-2 hover:border-red-500 hover:shadow-xl">
              <FaTruckFast className="text-3xl text-red-600" />
              <h3 className="mt-3 text-xl font-semibold">
                Fast Delivery
              </h3>
              <p className="mt-2 text-gray-600">
                Hot and fresh food delivered to your doorstep.
              </p>
            </div>

            <div className="rounded-2xl border p-5 transition hover:-translate-y-2 hover:border-red-500 hover:shadow-xl">
              <FaStar className="text-3xl text-red-600" />
              <h3 className="mt-3 text-xl font-semibold">
                Best Quality
              </h3>
              <p className="mt-2 text-gray-600">
                We never compromise on quality and customer satisfaction.
              </p>
            </div>
          </div>

          <button className="mt-10 rounded-xl bg-red-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-red-700">
            Read More
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
