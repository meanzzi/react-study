// memo를 써야하는 상황
import { useState, memo, useMemo } from "react";

function expensiveCalculation(data) {
  let result = 0;

  for (let i = 0; i < 50000000; i++) {
    result += i;
  }

  result += data.length;

  return result;
}

function HeavyChartWithoutMemo({ data }) {
  const result = expensiveCalculation(data);

  return <div>차트 계산값: {result}</div>;
}

const HeavyChart = memo(function HeavyChart({ data }) {
  const result = expensiveCalculation(data);

  return <div>차트 계산값: {result}</div>;
});

export default function HeavyChartTest() {
  const [query, setQuery] = useState("");

  // 데이터 안정적이지 않으면 memo 소용 없음. (배열 매번 새로 생성되므로)
  const chartData = useMemo(() => [1, 2, 3], []);

  return (
    <div>
      <h2>검색 입력</h2>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <hr />

      <h3>Memo X</h3>
      <HeavyChartWithoutMemo data={chartData} />
      <h3>Memo O</h3>
      <HeavyChart data={chartData} />
    </div>
  );
}
