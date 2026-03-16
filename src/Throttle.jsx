import React, { useEffect, useState } from "react";
import Functhrottle from "./Functhrottke";

export default function Throttle() {
  const [val, setVal] = useState("");

  useEffect(() => {
    return Functhrottle(val);
  }, [val]);

  return (
    <div>
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} />
    </div>
  );
}
