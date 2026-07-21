import Hero from "../components/Hero/Hero";
import PopularDishes from "../components/PopularDishes/PopularDishes";
import About from "../components/About/About";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Chefs from "../components/Chefs/Chefs";
import Testimonials from "../components/Testimonials/Testimonials";
import Gallery from "../components/Gallery/Gallery";
import Reservation from "../components/Reservation/Reservation";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
function Home() {
    return (
        <>

            <Hero />
            <PopularDishes />
            <About />
            <WhyChooseUs />
            <Chefs />
            <Testimonials />
            <Gallery />
            <Reservation />
            <Contact />
            <Footer />
        </>
    );
}

export default Home;
