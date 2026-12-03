
import {
  Leaf,
  ChartNoAxesColumnIncreasing,
  UsersRound,
  CheckCircle2,
} from "lucide-react";

import farmerImage from "../assets/farmer3.png";
import HeroAbout from "../assets/aboutImage.png";

const impactAreas = [
  {
    title: "Environmental Impact",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    icon: Leaf,
    description:
      "Promoting climate-resilient agriculture and reducing environmental footprint.",
    points: [
      "Reduced dependence on fossil fuels",
      "Lower greenhouse gas emissions",
      "Efficient water use and conservation",
      "Sustainable agricultural practices",
    ],
  },
  {
    title: "Economic Impact",
    image:
      farmerImage,
    icon: ChartNoAxesColumnIncreasing,
    description:
      "Improving productivity and creating new opportunities for farmers.",
    points: [
      "Higher crop yields and farm income",
      "Lower energy and water costs",
      "Jobs for youth and local communities",
      "Growth of climate-smart agribusinesses",
    ],
  },
  {
    title: "Social Impact",
    image:
      HeroAbout,
    icon: UsersRound,
    description:
      "Strengthening communities and promoting inclusive growth.",
    points: [
      "Access to reliable water for farming",
      "Skills development and training",
      "Opportunities for women and youth",
      "Stronger and more resilient communities",
    ],
  },
];

function ImpactAreas() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            Our Impact Areas
          </p>

          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Creating Value Across People, Planet and Prosperity
          </h2>
        </div>

        {/* Impact Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {impactAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <div
                key={index}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
               {/* Image */}
<div className="relative z-10 h-44 overflow-visible">
  <img
    src={area.image}
    alt={area.title}
    className="h-full w-full rounded-t-xl object-cover"
  />

  {/* Icon Badge */}
  <div className="absolute left-5 top-40 z-30 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-green-600 text-white shadow-lg">
    <Icon size={22} />
  </div>
</div>

{/* Card Content */}
<div className="relative z-0 rounded-b-xl bg-white p-5">
  <h3 className="mb-2 mt-3 text-lg font-bold text-gray-900">
    {area.title}
  </h3>

  <p className="mb-4 text-sm leading-relaxed text-gray-600">
    {area.description}
  </p>

  <ul className="space-y-2">
    {area.points.map((point, i) => (
      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
        <CheckCircle2
          size={16}
          className="mt-0.5 shrink-0 fill-green-600 text-green-600"
        />
        <span>{point}</span>
      </li>
    ))}
  </ul>
</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ImpactAreas;
