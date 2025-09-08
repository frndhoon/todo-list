// 유니온 타입 정의
type VesselStatus = "대기중" | "운항중";
type Port = "북항" | "남항" | "감천항" | "신항" | "다대포항";

// 객체 타입 정의
type Vessel = {
  name: string;
  status: VesselStatus;
};

// State 타입 정의
type VesselState = {
  vessel: Vessel;
  cargoCount: number;
  ports: Port[];
};

// Action 타입 정의
// type: state에 사용자가 할 일
// payload: state 업데이트를 위해 필요한 데이터
type VesselAction =
  | { type: "UPDATE_VESSEL_NAME"; payload: string }
  | { type: "UPDATE_VESSEL_STATUS"; payload: VesselStatus }
  | { type: "SET_CARGO_COUNT"; payload: number }
  | { type: "ADD_PORT"; payload: Port }
  | { type: "REMOVE_PORT"; payload: Port }
  | { type: "RESET_PORT" };

export {
  type VesselStatus,
  type Vessel,
  type Port,
  type VesselState,
  type VesselAction,
};
