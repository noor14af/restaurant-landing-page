import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
} from "react-icons/fa6";

function Contact() {
  return (
    <section className="bg-white py-24" id="contact">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-red-600">
            Contact Us
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
            Get In Touch
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            We'd love to hear from you. Visit us, call us or send us a message.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left */}
          <div>

            <div className="mb-8 flex items-start gap-5">
              <div className="rounded-full bg-red-600 p-4 text-white">
                <FaLocationDot />
              </div>

              <div>
                <h3 className="text-xl font-bold">Address</h3>
                <p className="mt-2 text-gray-600">
                  123 Food Street, New Delhi, India
                </p>
              </div>
            </div>

            <div className="mb-8 flex items-start gap-5">
              <div className="rounded-full bg-red-600 p-4 text-white">
                <FaPhone />
              </div>

              <div>
                <h3 className="text-xl font-bold">Phone</h3>
                <p className="mt-2 text-gray-600">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="mb-8 flex items-start gap-5">
              <div className="rounded-full bg-red-600 p-4 text-white">
                <FaEnvelope />
              </div>

              <div>
                <h3 className="text-xl font-bold">Email</h3>
                <p className="mt-2 text-gray-600">
                  info@thespecialtable.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="rounded-full bg-red-600 p-4 text-white">
                <FaClock />
              </div>

              <div>
                <h3 className="text-xl font-bold">Opening Hours</h3>
                <p className="mt-2 text-gray-600">
                  Mon - Sun : 10:00 AM - 11:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Right */}
          <form className="rounded-3xl bg-[#FFF8F0] p-8 shadow-lg">

            <input
              type="text"
              placeholder="Your Name"
              className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-red-600"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-red-600"
            />

            <input
              type="text"
              placeholder="Subject"
              className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-red-600"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-red-600"
            ></textarea>

            <button
              className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white transition hover:bg-red-700"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;