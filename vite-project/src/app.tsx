import { VesselDashboardState } from "./components/vessel/vessel-dashboard-state";
import { VesselDashboardReducer } from "./components/vessel/vessel-dashboard-reducer";

export const App = () => {
  return (
    <>
      <VesselDashboardState />
      <VesselDashboardReducer />
    </>
  );
};
