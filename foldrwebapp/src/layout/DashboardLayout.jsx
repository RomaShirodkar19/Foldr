import { useUser } from "@clerk/react";
import Navbar from "../components/Navbar";

const DashboardLayout = ({ children }) => {
    const { user } = useUser();
    return (
        <div>
            {/* Navbar */}
            <Navbar />
            {user && (
                <div className="flex">
                    <div className="max-[1080]:hidden">
                        {/* Sidebar */}
                        sidemenu
                    </div>
                    <div className="grow mx-5">{ children }</div>
                </div>
            )}

        </div>
  )
}

export default DashboardLayout;