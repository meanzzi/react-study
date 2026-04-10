import { memo, useState } from "react";

const Child = memo(({ onClick }) => {
  console.log("Child 렌더링됨");
  return <button onClick={onClick}>클릭</button>;
});

export default function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("clicked");
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <Child onClick={handleClick} />
    </div>
  );
}
