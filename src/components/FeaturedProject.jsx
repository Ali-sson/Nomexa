
import {
  MapPin,
  Users,
  Droplets,
  Leaf,
  Settings,
  BriefcaseBusiness,
  Clock,
} from "lucide-react";

import irrigation from "../assets/irrigation.png";

const projectStats = [
  {
    icon: Users,
    value: "2,500+",
    label: "Farmers supported",
  },
  {
    icon: Droplets,
    value: "1.2M+",
    label: "Liters of water pumped",
  },
  {
    icon: Leaf,
    value: "60%",
    label: "Increase in crop yields (for participating farmers)",
  },
  {
    icon: Settings,
    value: "46.2%",
    label: "Reduction in diesel use",
  },
  {
    icon: BriefcaseBusiness,
    value: "120",
    label: "Jobs created (direct and indirect)",
  },
  {
    icon: Clock,
    value: "1 Year",
    label: "Ongoing monitoring and support",
  },
];

function FeaturedProject() {
  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-xl bg-white shadow-lg lg:grid-cols-12">

        {/* Project Description */}
        <div className="flex flex-col justify-center bg-[#063b2e] p-6 text-white sm:p-8 lg:col-span-3">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-green-300">
            Featured Project
          </p>

          <h2 className="mb-3 text-2xl font-extrabold leading-tight sm:text-3xl">
            SolvÖx Smart Pump in Action
          </h2>

          <p className="mb-6 text-sm leading-relaxed text-gray-200">
            Our solar-powered irrigation solution, SolvÖx Smart Pump, is
            helping farmers access reliable water, grow more food and
            adapt to climate change.
          </p>

          <a
            href="#project-details"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-xs font-semibold text-white transition hover:bg-green-600"
          >
            View Project Details
            <span>→</span>
          </a>
        </div>

        {/* Project Image */}
        <div className="h-64 lg:col-span-4 lg:h-full lg:min-h-[300px]">
          <img
            src={irrigation}
            alt="Solar-powered irrigation system on a farm"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Project Statistics */}
        <div className="flex items-center bg-white p-5 sm:p-7 lg:col-span-5">
          <div className="w-full">

            {/* Location */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                <MapPin size={19} />
              </div>

              <div>
                <p className="text-xs font-bold text-gray-900">
                  Pilot Deployment
                </p>
                <p className="text-[11px] text-gray-500">
                  Kano State, Nigeria
                </p>
              </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {projectStats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={index}
                    className="border-l border-gray-100 pl-3"
                  >
                    <div className="mb-2 flex items-center gap-2 text-green-600">
                      <Icon size={19} />
                      <h3 className="text-lg font-extrabold text-gray-900">
                        {stat.value}
                      </h3>
                    </div>

                    <p className="text-[10px] leading-relaxed text-gray-500">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturedProject;
