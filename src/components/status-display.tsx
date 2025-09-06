// status.ts

// StatusDisplay.tsx
import { type Status } from "../types/status";

type StatusDisplayProps = {
  status: Status;
  message?: string; // default message 사용 시 빈 문자열
};

// 상태에 따라 컴포넌트를 동적으로 반환하는 컴포넌트
// status: 상태
// message: 성공/실패 시 출력할 메세지
export const StatusDisplay = ({
  status,
  message,
}: StatusDisplayProps): React.ReactNode => {
  switch (status) {
    case "loading":
      return <LoadingSpinner message={message} />;

    case "success":
      return <SuccessMessage message={message} />;

    case "error":
      return <ErrorMessage message={message} />;
  }
};
