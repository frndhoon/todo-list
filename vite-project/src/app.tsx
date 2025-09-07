import { VesselDashboardState } from "./components/vessel/vessel-dashboard-state";
import { VesselDashboardReducer } from "./components/vessel/vessel-dashboard-reducer";

function App() {
  return (
    <>
      <VesselDashboardState />
      <VesselDashboardReducer />
    </>
  );
}

export default App;
