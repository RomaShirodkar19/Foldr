import { User } from "lucide-react";
import { useUser } from "@clerk/react";
import { useNavigate } from "react-router-dom";
import { SIDE_MENU_DATA } from "../assets/data";

const SideMenu = ({ activeMenu }) => {
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <div className="w-64 h-[calc(100vh-58px)] bg-[#007979] p-5 sticky top-[61px] z-20">
      <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
        {user?.imageUrl ? (
          <img
            src={user.imageUrl}
            alt="Profile image"
            className="w-20 h-20 bg-slate-400 rounded-full"
          />
        ) : (
          <User className="w-20 h-20 text-white" />
        )}

        <h5 className="text-white text-xl font-medium leading-6">
          {user?.fullName || ""}
        </h5>
      </div>

      {SIDE_MENU_DATA.map((item, index) => {
        const isActive = activeMenu === item.label;

        return (
          <button
            key={`menu_${index}`}
            onClick={() => navigate(item.path)}
            className={`group relative overflow-hidden w-full flex items-center gap-4 font-medium px-6 py-3 rounded-lg mb-3 transition-all duration-200 cursor-pointer
              ${
                isActive
                  ? "bg-[#FFF0E4] text-[#007979] shadow-md"
                  : "text-white hover:bg-[#FFF0E4] hover:text-[#007979] hover:shadow-md"
              }`}
          >
            {/* Shine / whoosh sweep on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full -translate-x-full skew-x-[-20deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.7),transparent)] transition-transform duration-700 ease-out group-hover:translate-x-full"
            />

            <item.icon className="relative w-6 h-6 shrink-0" />
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SideMenu;