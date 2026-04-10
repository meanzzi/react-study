import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate("/parent")}>1</button>
      <button onClick={() => navigate("/chart")}>2-1</button>
    </div>
  );
}
