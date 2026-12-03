
import {
  Users,
  Sprout,
  Droplet,
  TreePine,
  Leaf,
} from "lucide-react";

const impactStats = [
  {
    icon: Users,
    value: "17,600+",
    description: "People reached across communities",
    color: "text-green-700",
  },
  {
    icon: Sprout,
    value: "263+",
    description: "Households and farms supported",
    color: "text-green-700",
  },
  {
    icon: Droplet,
    value: "1.2M+",
    description: "Liters of water pumped for irrigation",
    color: "text-sky-600",
  },
  {
    icon: TreePine,
    value: "120",
    description: "Direct and indirect jobs created",
    color: "text-green-700",
  },
  {
    icon: Leaf,
    value: "46.2%",
    description:
      "Estimated reduction in diesel use and associated emissions",
    color: "text-green-700",
  },
];

function ImpactAtGlance() {
  return (
    <section className="w-full px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-xl border border-gray-100 bg-gradient-to-r from-gray-50 to-white p-5 shadow-sm">

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 lg:items-center lg:gap-3">

          {/* Section heading */}
          <div className="flex items-center border-b border-gray-200 pb-4 sm:border-b-0 sm:pb-0 lg:min-h-[65px] lg:border-r lg:pr-4">
            <h2 className="text-sm font-extrabold uppercase leading-6 tracking-wide text-gray-800">
              Our Impact
              <br />
              At a Glance
            </h2>
          </div>

          {/* Impact statistics */}
          {impactStats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex items-start gap-3 border-b border-gray-200 pb-4 sm:border-b-0 sm:pb-0 lg:min-h-[65px] lg:border-r lg:pr-3 last:lg:border-r-0"
              >
                <Icon
                  size={29}
                  strokeWidth={2.5}
                  className={`mt-1 shrink-0 ${item.color}`}
                />

                <div>
                  <h3 className="text-xl font-extrabold leading-none text-gray-900">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs leading-4 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default ImpactAtGlance;
