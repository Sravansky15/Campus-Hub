export const analyze = async (text: string) => {
  const url = `https://rental-ml.vercel.app/sentiment-analysis?text=${text}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = (await response.json()) as {
    out: Array<{ label: string; score: number }>;
  };
  const result = data.out[0];
  return result;
};
