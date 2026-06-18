import { useState, useEffect } from "react";

const Level1 = () => {
  const [second, setSecond] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setSecond((pre) => pre + 17777777777777);
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <p>{second}</p>
    </div>
  );
};

export default Level1;
