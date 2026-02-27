import { products } from "../data/product";
import Hero from "../components/home/Hero";
import PremiumFeatures from "../components/home/PremiumFeatures";
import Lookbook from "../components/home/Lookbook";
import QualitySection from "../components/home/QualitySection";
import Testimonial from "../components/home/Testimonial";
import Footer from "../components/Footer";

export default function Home() {

    
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="space-y-8 md:space-y-16 overflow-x-hidden">
            <Hero />
            <Lookbook />
            <PremiumFeatures />
            <QualitySection />
            <Testimonial />
            <Footer />
        </div>
    );
}
