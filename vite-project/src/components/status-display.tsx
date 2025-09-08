// StatusDisplay.tsx
import { type Status } from "../types/status";

type StatusDisplayProps = {
  status: Status;
  message?: string; // apiResponse.data.message
};

// 상태에 따라 컴포넌트를 동적으로 반환하는 컴포넌트
// status: 상태
// message: 성공/실패 시 출력할 메세지
export const StatusDisplay = ({ status, message }: StatusDisplayProps) => {
  if (status === "loading") {
    return <div>Loading...</div>;
  }

  const isSuccess = status === "success";

  let bgColor;
  let textColor;
  let icon;

  if (isSuccess) {
    bgColor = "bg-green-100";
    textColor = "text-green-800";
    icon = "✅";
  } else {
    bgColor = "bg-red-100";
    textColor = "text-red-800";
    icon = "❌";
  }

  return (
    <div className={`${bgColor} ${textColor}`}>
      {icon} {message}
    </div>
  );
};
