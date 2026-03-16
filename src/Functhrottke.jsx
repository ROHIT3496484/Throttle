import React from "react";

export default function Functhrottle(val) {
  let timer = setInterval(() => {
    console.log(val);
  }, 2000);

  return () => clearInterval(timer);
}
