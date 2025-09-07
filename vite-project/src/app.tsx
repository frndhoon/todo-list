import { Button } from "./components/button";

function App() {
  const handleClick = () => {
    console.log("버튼 클릭");
  };

  return (
    <>
      <Button onClick={handleClick}>확인</Button>
    </>
  );
}

export default App;
