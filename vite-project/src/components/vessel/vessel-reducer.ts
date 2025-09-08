import { type VesselState, type VesselAction } from "../../types/vessel";
import {
  DEFAULT_PORTS,
  DEFAULT_VESSEL,
  DEFAULT_CARGO_COUNT,
} from "../../constants/vessel";

// 초기 상태
export const initialVesselState: VesselState = {
  vessel: DEFAULT_VESSEL,
  cargoCount: DEFAULT_CARGO_COUNT,
  ports: DEFAULT_PORTS,
};

// Reducer 함수
export const vesselReducer = (
  state: VesselState,
  action: VesselAction
): VesselState => {
  // 일반적으로 switch문을 사용하는 것이 가독성 측면에서 좋다고 생각함
  // action.type이라는 단일 조건이 기준이기 때문에 가독성 측면에서 좋다고 생각함

  switch (action.type) {
    case "UPDATE_VESSEL_NAME":
      return {
        ...state,
        vessel: { ...state.vessel, name: action.payload },
      };
    case "UPDATE_VESSEL_STATUS":
      return {
        ...state,
        vessel: { ...state.vessel, status: action.payload },
      };
    case "SET_CARGO_COUNT":
      return {
        ...state,
        cargoCount: action.payload,
      };
    case "ADD_PORT":
      return {
        ...state,
        ports: [...state.ports, action.payload],
      };
    case "REMOVE_PORT":
      return {
        ...state,
        ports: state.ports.filter((port) => port !== action.payload),
      };
    case "RESET_PORT":
      return initialVesselState;
  }
};
