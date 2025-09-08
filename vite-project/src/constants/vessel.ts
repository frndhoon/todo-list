import { type Port, type Vessel } from "../types/vessel";

const DEFAULT_VESSEL: Vessel = {
  name: "부산호",
  status: "대기중",
};

const DEFAULT_CARGO_COUNT: number = 0;

const DEFAULT_PORTS: Port[] = [];

export { DEFAULT_VESSEL, DEFAULT_CARGO_COUNT, DEFAULT_PORTS };
