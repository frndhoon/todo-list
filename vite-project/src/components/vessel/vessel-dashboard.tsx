import { useState } from "react";

import { type Vessel, type Port } from "../../types/vessel";

// 선박 대시보드 컴포넌트
export const VesselDashboard = () => {
  // 객체 타입 state
  const [vessel, setVessel] = useState<Vessel>({
    name: "부산호",
    status: "대기중",
  });

  // 기본 타입 state
  const [cargoCount, setCargoCount] = useState<number>(0);

  // 배열 타입 state
  const [ports, setPorts] = useState<Port[]>(["북항"]);

  return <></>;
};

// import { useReducer } from "react";

// import { vesselReducer, initialVesselState } from "./vessel-reducer";

// export const VesselDashboard = () => {
//   const [state, dispatch] = useReducer(vesselReducer, initialVesselState);

//   return <></>;
// };
