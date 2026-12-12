import { UserButton } from "@clerk/react";
import DashboardLayout from "../layout/DashboardLayout";

const Dashboard = () => {
  return (
    <DashboardLayout activeMenu="Dashboard">
      <div>
        Dashboard Content
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
