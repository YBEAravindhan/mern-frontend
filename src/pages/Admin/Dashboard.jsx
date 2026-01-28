import { useContext, useEffect, useState } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/userContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import { addThousandsSeperator } from "../../utils/helper";
import InfoCard from "../../components/Cards/InfoCard";
import { LuArrowRight } from "react-icons/lu";
import TaskListTable from "../../components/layouts/TaskListTable";
import CustomPieChart from "../../components/Charts/CustomPieChart";
import CustomBarChart from "../../components/Charts/CustomBarChart";

const COLORS = ["#8D51FF", "#00BBDB", "#7BCE00"];

const Dashboard = () => {
  useUserAuth();

  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
const [barChartData, setBarChartData] = useState([]);

const prepareChartData = (charts) => {
  if (!charts) return;

  // PIE CHART DATA
  if (charts.taskDistribution) {
    setPieChartData([
      { status: "Pending", count: charts.taskDistribution.Pending || 0 },
      { status: "In Progress", count: charts.taskDistribution.InProgress || 0 },
      { status: "Completed", count: charts.taskDistribution.Completed || 0 },
    ]);
  }

  // BAR CHART DATA ✅
  if (charts.taskPriorityLevels) {
    setBarChartData([
      { priority: "Low", count: charts.taskPriorityLevels.Low || 0 },
      { priority: "Medium", count: charts.taskPriorityLevels.Medium || 0 },
      { priority: "High", count: charts.taskPriorityLevels.High || 0 },
    ]);
  }
};


  const getDashboardData = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.TASKS.GET_DASHBOARD_DATA,
      );

      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data.charts || null);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const onSeeMore = () => {
    navigate("/admin/tasks");
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="card my-5">
        <h2 className="text-xl md:text-2xl">Good Morning! {user?.name}</h2>
        <p className="text-xs text-gray-400 mt-1.5">
          {moment().format("dddd Do MMM YYYY")}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-5">
          <InfoCard
            label="Total Tasks"
            value={addThousandsSeperator(
              dashboardData?.charts?.taskDistribution?.All || 0,
            )}
            color="bg-primary"
          />

          <InfoCard
            label="In Progress"
            value={addThousandsSeperator(
              dashboardData?.charts?.taskDistribution?.InProgress || 0,
            )}
            color="bg-cyan-500"
          />

          <InfoCard
            label="Completed"
            value={addThousandsSeperator(
              dashboardData?.charts?.taskDistribution?.Completed || 0,
            )}
            color="bg-lime-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <h5 className="font-medium">Task Distribution</h5>
          </div>

          <CustomPieChart data={pieChartData} colors={COLORS} />
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h5 className="font-medium">Task Priority Levels</h5>
          </div>

          <CustomBarChart data={barChartData} />
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center">
          <h3 className="text-lg">Recent Tasks</h3>
          <button className="card-btn" onClick={onSeeMore}>
            See All <LuArrowRight />
          </button>
        </div>

        <TaskListTable tableData={dashboardData?.recentTasks || []} />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
