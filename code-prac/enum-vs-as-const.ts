// enum ver.
export enum EUserRole {
  Admin = "administrator",
  ShippingCompany = "shipping_company", // 선사
  Forwarder = "forwarder", // 운송사
}

// as const ver.
export const CUserRole = {
  Admin: "administrator",
  ShippingCompany: "shipping_company", // 선사
  Forwarder: "forwarder", // 운송사
} as const;

export type UserRoleType = (typeof CUserRole)[keyof typeof CUserRole];
// typeof로 UserRole의 타입을 가져오고,
// keyof로 'Admin', 'ShippingCompany'와 같은 key 값을 얻고,
// UserRole에서 key에 해당하는 값을 찾으면, 'administrator'와 같은 value를 얻어
// 해당 값의 타입을 typeof로 정의
// -> 번거로움, 가독성 저하
