
import {
  Activity,
  Droplets,
  Sun,
  Recycle,
  Factory,

  Leaf,
} from "lucide-react";

const goals = [
  {
    number: "03",
    title: "GOOD HEALTH AND WELL-BEING",
    color: "bg-[#4CAF50]",
    icon: Activity,
  },
  {
    number: "06",
    title: "CLEAN WATER AND SANITATION",
    color: "bg-[#00AED9]",
    icon: Droplets,
  },
  {
    number: "07",
    title: "AFFORDABLE AND CLEAN ENERGY",
    color: "bg-[#FDB714]",
    icon: Sun,
  },
  {
    number: "09",
    title: "INDUSTRY, INNOVATION AND INFRASTRUCTURE",
    color: "bg-[#F36D25]",
    icon: Factory,
  },
  {
    number: "12",
    title: "RESPONSIBLE CONSUMPTION AND PRODUCTION",
    color: "bg-[#BF8B2E]",
    icon: Recycle,
  },
  {
    number: "13",
    title: "CLIMATE ACTION",
    color: "bg-[#3F7E44]",
    icon: Leaf,
  },
];

function SustainableGoals() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12">

        {/* Left Content */}
        <div className="lg:col-span-4">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-green-700">
            Contributing to the Global Goals
          </p>

          <h2 className="mb-3 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
            Aligned with the Sustainable Development Goals
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-gray-600">
            Our work directly contributes to key UN Sustainable
            Development Goals by promoting clean energy, food
            security, climate action and inclusive economic growth.
          </p>
        </div>

        {/* Right SDG Cards */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6 lg:col-span-8">
          {goals.map((goal) => {
            const Icon = goal.icon;

            return (
              <div
                key={goal.number}
                className={`${goal.color} flex min-h-[125px] flex-col justify-between rounded-sm p-3 text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                {/* Number and Title */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className="text-2xl font-extrabold">
                      {goal.number}
                    </span>
                  </div>

                  <p className="text-[8px] font-bold uppercase leading-tight tracking-wide sm:text-[9px]">
                    {goal.title}
                  </p>
                </div>

                {/* Icon */}
                <div className="mt-3 flex justify-center">
                  <Icon
                    size={32}
                    strokeWidth={1.8}
                    className="text-white"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default SustainableGoals;
