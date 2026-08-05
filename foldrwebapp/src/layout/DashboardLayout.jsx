import { useUser } from "@clerk/react";

const DashboardLayout = ({ children }) => {
    const { user } = useUser();
    return (
        <div>
            {/* Navbar */}
            navbar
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