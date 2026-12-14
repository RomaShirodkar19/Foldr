import { Menu, X, Folder } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Show, UserButton } from "@clerk/react";
import SideMenu from "./SideMenu";
import CreditsDisplay from "./CreditsDisplay";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <div className="flex items-center justify-between top-0 z-50 bg-[#FFF0E4]/80 backdrop-blur-md border-b border-[#FFE0C5] px-6 py-3">
      {/* Left corner - burger menu and title */}
      <div className="flex items-center gap-5">
        <button
          className="block lg:hidden p-2 rounded-md hover:bg-[#F9F0E0] transition-colors"
          onClick={() => setOpenSideMenu(!openSideMenu)}
        >
          {openSideMenu ? (
            <X className="text-2xl text-[#007979]" />
          ) : (
            <Menu className="text-2xl text-[#007979]" />
          )}
        </button>

        <div className="flex items-center gap-2 group">
          <div className="relative w-8 h-8">
            {/* Folded-corner icon using teal palette */}
            <div className="w-8 h-8 bg-[#007979] rounded-md flex items-center justify-center">
              <Folder size={18} className="text-[#FFF0E4]" strokeWidth={2} />
            </div>
            {/* Folded corner accent */}
            <div
              className="absolute bottom-0 right-0 w-0 h-0"
              style={{
                borderStyle: "solid",
                borderWidth: "0 0 8px 8px",
                borderColor: "transparent transparent #FFF0E4 transparent",
              }}
            />
          </div>
          <span className="text-[#007979] font-semibold text-xl tracking-tight">
            Foldr
          </span>
        </div>
      </div>

      {/* Right corner - auth buttons */}

      <Show when="signed-in">
        <div className="flex items-center gap-4">
          <Link to="/subscriptions">
            <CreditsDisplay credits={5} />
          </Link>

          <div>
            <UserButton />
          </div>
        </div>
      </Show>

      { /* Mobile side menu */}

      {openSideMenu && (
        <div className="fixed top-[65px] left-0 right-0 bg-[#007979] text-white lg:hidden z-20">
          <SideMenu activeMenu={activeMenu}/>
        </div>
      )}



    </div>
  );
};

export default Navbar;
