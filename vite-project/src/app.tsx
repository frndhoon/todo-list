import { VesselDashboardState } from "./components/vessel/vessel-dashboard-state";
import { VesselDashboardReducer } from "./components/vessel/vessel-dashboard-reducer";
import { StatusDisplay } from "./components/status-display";
import { useEffect, useState } from "react";
import { type Status } from "./types/status";

export const App = () => {
  const [status, setStatus] = useState<Status>("loading");

  const getFakeApi = async () => {
    try {
      const response = await fetch("https://api.escuelajs.co/api/v1/products", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("HTTP Error");
      }
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  };

  useEffect(() => {
    getFakeApi();
  }, []);

  return (
    <>
      {/* <VesselDashboardState /> */}
      {/* <VesselDashboardReducer /> */}
      <StatusDisplay status={status} message="" />
    </>
  );
};
