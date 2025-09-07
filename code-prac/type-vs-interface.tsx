// type 키워드를 사용한 객체 타입 정의
export type CustomType = {
  name: string;
};

// interface 키워드를 사용한 객체 타입 정의
export interface CustomInterface {
  name: string;
}

// CustomType 타입의 변수 선언 및 할당
const customType: CustomType = { name: "Type" };

// CustomInterface 타입의 변수 선언 및 할당
const customInterface: CustomInterface = { name: "Interface" };
