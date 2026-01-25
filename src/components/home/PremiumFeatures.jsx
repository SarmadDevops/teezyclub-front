import { GiTShirt } from "react-icons/gi";
import { FaCouch } from "react-icons/fa";
import { MdConstruction } from "react-icons/md";
import Feature from "./Feature";

export default function PremiumFeatures() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-16">
      <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center">
        Why Our Tracksuits Stand Out
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <Feature icon={<GiTShirt />} title="Premium Material" />
        <Feature icon={<FaCouch />} title="Comfort Fit" />
        <Feature icon={<MdConstruction />} title="Durable & Long-Lasting" />
      </div>
    </section>
  );
}
