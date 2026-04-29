import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decreaseNum, increaseByNum, increaseNum } from "../Redux/appSlice";

const Home = () => {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState();
  return (
    <div>
      This is the home page for our class
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input style={{border: "black"}}
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
        />

        <button
          onClick={() => dispatch(decreaseNum())}
          style={{
            background: "#ff4d4d",
            color: "white",
            border: "none",
            padding: "15px 20px",
          }}
        >
          -
        </button>
        <span style={{ fontSize: "20px" }}>{count}</span>
        <button
          onClick={() => dispatch(increaseNum())}
          style={{
            background: "green",
            color: "white",
            border: "none",
            padding: "15px 20px",
          }}
        >
          +
        </button>
        <button
          onClick={() => dispatch(increaseByNum(inputValue))}
          style={{
            background: "green",
            color: "white",
            border: "none",
            padding: "15px 20px",
          }}
        >
          +{inputValue}
        </button>
      </div>
    </div>
  );
};

export default Home;
