import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nextLight } from "../redux/trafficSlice";

export default function Traffic() {
  const dispatch = useDispatch();
  const active = useSelector((state) => state.traffic.active);

  useEffect(() => {
    const timer = setInterval(() => {
      dispatch(nextLight());
    }, 2000);

    return () => clearInterval(timer);
  }, [dispatch]);

  const lightStyle = (color) => ({
    width: 80,
    height: 80,
    borderRadius: "100%",
    backgroundColor: color,
    margin: "15px auto",
    opacity: active === color ? 1 : 0.3,
    boxShadow: active === color ? `0 0 25px ${color}` : "none",
    transition: "0.3s",
  });

  return (
    <div>
      <h2>Auto Traffic Light (Redux)</h2>

      <div
        style={{
          background: "black",
          padding: 20,
          width: 110,
          margin: "auto",
          borderRadius: 20,
        }}
      >
        <div style={lightStyle("red")} />
        <div style={lightStyle("yellow")} />
        <div style={lightStyle("green")} />
      </div>
    </div>
  );
}
