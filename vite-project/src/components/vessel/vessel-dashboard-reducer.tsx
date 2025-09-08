import { useReducer, useState } from "react";
import { vesselReducer, initialVesselState } from "./vessel-reducer";
import type { Port, VesselStatus } from "../../types/vessel";

// useReducer 버전 컴포넌트
export const VesselDashboardReducer = () => {
  const [state, dispatch] = useReducer(vesselReducer, initialVesselState);
  const [newPort, setNewPort] = useState<Port | undefined>(undefined);

  const handleAddPort = () => {
    if (newPort && !state.ports.includes(newPort)) {
      dispatch({ type: "ADD_PORT", payload: newPort });
      setNewPort(undefined);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-green-800">
        ⚓ 선박 대시보드 (useReducer)
      </h2>

      {/* 선박 정보 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">선박명</label>
          <input
            type="text"
            value={state.vessel.name}
            onChange={(e) =>
              dispatch({ type: "UPDATE_VESSEL_NAME", payload: e.target.value })
            }
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">상태</label>
          <select
            value={state.vessel.status}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_VESSEL_STATUS",
                payload: e.target.value as VesselStatus,
              })
            }
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="대기중">대기중</option>
            <option value="운항중">운항중</option>
          </select>
        </div>
      </div>

      {/* 화물 정보 */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">화물 수량</label>
        <div className="flex items-center gap-4">
          <input
            type="number"
            value={state.cargoCount}
            onChange={(e) =>
              dispatch({
                type: "SET_CARGO_COUNT",
                payload: parseInt(e.target.value) || 0,
              })
            }
            min="0"
            className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <span className="text-gray-600">개</span>
        </div>
      </div>

      {/* 항구 관리 */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">기항지</label>
        <div className="flex gap-2 mb-3">
          <select
            value={newPort ?? ""}
            onChange={(e) =>
              setNewPort(
                e.target.value === "" ? undefined : (e.target.value as Port)
              )
            }
            className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="" disabled>
              항구 선택
            </option>
            <option value="북항">북항</option>
            <option value="남항">남항</option>
            <option value="감천항">감천항</option>
            <option value="신항">신항</option>
            <option value="다대포항">다대포항</option>
          </select>
          <button
            onClick={handleAddPort}
            disabled={!newPort}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            추가
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {state.ports.map((port, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
            >
              {port}
              <button
                onClick={() => dispatch({ type: "REMOVE_PORT", payload: port })}
                className="ml-1 text-green-600 hover:text-green-800"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* 리셋 버튼 */}
      <button
        onClick={() => {
          dispatch({ type: "RESET_PORT" });
          setNewPort(undefined);
        }}
        className="w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
      >
        초기화
      </button>
    </div>
  );
};
