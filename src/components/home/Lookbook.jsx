import { Link } from "react-router-dom";
import { MdOutlineTouchApp } from "react-icons/md";

export default function Lookbook() {
  return (
    <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        <div className="grid grid-cols-12 gap-3 md:gap-4 order-2 lg:order-1">
          <div className="col-span-7 mt-6 md:mt-12">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1768215951564-7a24614516da?q=80&w=428&auto=format&fit=crop"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                alt="Tracksuit front"
              />
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-3 md:gap-4">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl h-40 md:h-64 group">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                alt="Tracksuit detail"
              />
            </div>

            <div className="rounded-2xl md:rounded-3xl bg-purple-700 p-4 md:p-8 text-white flex items-center justify-center text-center">
              <p className="text-sm md:text-xl font-bold italic leading-tight">
                “Designed for everyday hustle.”
              </p>
            </div>
          </div>
        </div>
          
        <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Beyond Gym. <br />
            <span className="text-purple-700 italic">Pure Lifestyle.</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg">
            Ye tracksuits sirf gym ke liye nahi — airport, street ya casual
            hangout, har jagah fit bante hain.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {["Breathable Fabric","Flexible Stretch","No Color Fade","Deep Utility Pockets"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <MdOutlineTouchApp className="text-purple-700 text-xl shrink-0" />
                <p className="font-semibold text-sm md:text-base">{item}</p>
              </div>
            ))}
          </div>

          <Link
            to="/shop"
            className="inline-block w-full sm:w-auto text-center bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-purple-800 transition shadow-lg"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
