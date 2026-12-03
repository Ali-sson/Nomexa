
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ReachImage from "../assets/map.png";
import FarmerImage from "../assets/farmer.png";

const OurReach = () => {
  return (
    <section className="bg-[#F8FAF7] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* LEFT - OUR REACH */}
          <div className="lg:col-span-3">
            <span className="text-[#39865B] text-xs font-bold tracking-[0.2em] uppercase">
              Our Reach
            </span>

            <h2 className="text-3xl md:text-[36px] leading-[1.12] font-bold text-[#142B24] mt-3">
              Building Impact
              <br />
              Across Regions
            </h2>

            <p className="text-sm text-gray-600 leading-6 mt-4 max-w-sm">
              We are currently implementing and expanding our solutions
              across communities in Northern Nigeria, with plans to scale
              to other regions in Africa.
            </p>

            <Link
              to="/projects"
              className="inline-flex items-center gap-3 bg-[#075B3B] hover:bg-[#064A31] text-white text-sm font-semibold px-6 py-3.5 rounded-full mt-6 transition-all duration-300"
            >
              Explore Our Projects
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* MIDDLE - PROJECT IMAGE */}
          <div className="lg:col-span-5">
            <div className="w-full h-[280px] md:h-[340px] lg:h-[360px] rounded-2xl overflow-hidden">
              <img
                src={ReachImage}
                alt="Agricultural project implementation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT - FARMER TESTIMONIAL */}
          <div className="lg:col-span-4">
            <span className="text-[#39865B] text-xs font-bold tracking-[0.2em] uppercase">
              Voices From The Field
            </span>

            <h3 className="text-2xl font-bold text-[#142B24] mt-2 mb-5">
              What Farmers Say
            </h3>

            {/* Single Testimonial */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

              <div className="flex flex-col sm:flex-row gap-5">

                {/* Farmer Image */}
                <div className="shrink-0">
                  <img
                    src={FarmerImage}
                    alt="Farmer testimonial"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                </div>

                {/* Testimonial Text */}
                <div>
                  <p className="text-sm text-gray-700 leading-6">
                    "The solar pump has changed our farming. We now have
                    water when we need it, and our yields have increased
                    significantly."
                  </p>

                  <h4 className="text-sm font-bold text-[#183D2E] mt-3">
                    – Alhaji Musa
                  </h4>

                  <p className="text-xs text-gray-500 mt-1">
                    Farmer, Kano State
                  </p>
                </div>

              </div>
            </div>

            {/* Navigation Decoration */}
            {/* <div className="flex items-center justify-between mt-5">

              <button
                type="button"
                aria-label="Previous testimonial"
                disabled
                className="w-10 h-10 rounded-full bg-white border border-gray-100 text-gray-400 flex items-center justify-center"
              >
                <ChevronLeft size={19} />
              </button>

              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#075B3B]"></span>
                <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                <span className="w-2 h-2 rounded-full bg-gray-300"></span>
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                disabled
                className="w-10 h-10 rounded-full bg-white border border-gray-100 text-gray-400 flex items-center justify-center"
              >
                <ChevronRight size={19} />
              </button>

            </div> */}
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurReach;
