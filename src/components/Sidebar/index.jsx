import { CiCirclePlus } from "react-icons/ci";
import { BsFillChatRightTextFill } from "react-icons/bs";

const Sidebar = () => {
  return (
    <div className="w-full -my-10 md:ml-5 ">
      <div className="relative flex flex-col items-center md:items-start">
        <div className="mb-4">
          <img
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover mx-auto md:mx-0"
            src="/logo.png"
            alt="Profile"
          />
        </div>

        <div className="flex flex-col space-y-2 text-center md:text-left">
          <p className="text-2xl font-bold">Punit Bhadana</p>
          <p className="bg-green-50 text-green-700 font-semibold px-4 py-1 rounded-lg text-sm inline-flex items-center justify-center gap-2 mx-auto md:mx-0">
            <span>&bull;</span> Available Now
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4" /* svg omitted for brevity */ />
             Singer
          </div>
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4" /* svg omitted for brevity */ />
            Open to Creative Collaborations
          </div>
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4" /* svg omitted for brevity */ />
            New Delhi, India
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center md:items-start space-y-3 w-full">
          <button className="bg-[#0057FF] text-white w-full max-w-sm h-10 rounded-full flex items-center justify-center gap-2 font-bold">
            <CiCirclePlus size={20} />
            Follow
          </button>
          <a
            href="https://wa.me/919811045564"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-sm h-10 bg-[#F5F8FF] text-[#0057FF] rounded-full border font-bold flex items-center justify-center gap-2 cursor-pointer hover:bg-blue-50"
          >
            <BsFillChatRightTextFill />
            Message
          </a>
        </div>

        {/* Info Sections */}
        <div className="mt-6 space-y-6 w-full max-w-sm">
          {/* Hire Section */}
          <div className="border p-4 rounded-xl space-y-4">
            <h2 className="font-bold text-base">Punit </h2>
            <hr className="border-gray-200" />
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold text-sm text-[#191919]">
                  Musical Performances / Collaborations
                </p>
                <p className="text-[12px] text-[#707070] font-semibold">
                  Availability: Open to Opportunities
                </p>
              </div>
              <button className="text-[#0057FF] text-xl">{">"}</button>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-2">
            {[
              ["Project Views", 756],
              ["Appreciations", 23],
              ["Followers", 12],
              ["Following", 27],
            ].map(([label, count]) => (
              <div key={label} className="flex justify-between">
                <p className="text-sm font-semibold text-[#191919]">{label}</p>
                <p className="font-semibold text-sm">{count}</p>
              </div>
            ))}
          </div>

          {/* LinkedIn */}
          <div className="space-y-2 ">
            <p className="text-xs font-semibold text-[#707070]">ON THE WEB</p>
            <a
              href="https://www.linkedin.com/in/arpit-bansal-516681183?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex justify-between items-center mt-2 border rounded-lg p-2 cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src="/linkedin.png"
                    alt="LinkedIn"
                    className="w-5 h-5 "
                  />
                  <p className="text-sm font-semibold pt-1">LinkedIn</p>
                </div>
                <span className="text-gray-400">↗</span>
              </div>
            </a>
          </div>

          {/* Instagram */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#707070]">TEAMS</p>
            <a
              href="https://www.instagram.com/Punit Bhadana/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex justify-between items-center mt-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <img src="/instagram.png" alt="Team" className="w-6 h-6 " />
                  <div>
                    <p className="font-bold text-sm">Creative+</p>
                    <p className="text-xs text-gray-500">New Delhi, India</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-[#707070]">
                  + Follow
                </button>
              </div>
            </a>
          </div>

          {/* About */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#707070]">
              KNOW YOUR ARTIST
            </p>
            <p className="text-sm text-gray-800">
              Music isn't just my profession - it's my passion...
            </p>
            <ul className="list-disc ml-5 space-y-1 text-sm text-gray-700">
              <li>Proficient in Indian Classical Ragas & Talas</li>
              <li>Live Performance, Vocal Instruction, Cultural Events</li>
              <li>Traditional, authentic musical approach</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
