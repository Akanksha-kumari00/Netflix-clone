import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileLine } from "react-icons/ri";

function Reasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay />,
    },
    {
      title: "Download your series to watch offline",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <FaCloudDownloadAlt />,
    },
    {
      title: "Watch everywhere",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <GiWatchtower />,
    },
    {
      title: "Create profiles for children",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <RiStarSmileLine />,
    },
  ];

  return (
    <div className="mt-16">
      
      {/* ✅ Container (MOST IMPORTANT) */}
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="font-bold text-3xl mb-10">
          More reasons to join
        </div>

        {/* ✅ Grid instead of flex */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

          {reasons.map((reason, index) => {
            return (
              <div
                key={index}
                className="h-[320px] rounded-2xl p-5 bg-gradient-to-b from-blue-950 to-gray-900 relative"
              >
                <div className="font-bold text-[20px]">
                  {reason.title}
                </div>

                <div className="py-5 text-gray-400 text-[15px]">
                  {reason.detail}
                </div>

                <div className="text-6xl absolute bottom-5 right-5 opacity-60">
                  {reason.icon}
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
export default Reasons;