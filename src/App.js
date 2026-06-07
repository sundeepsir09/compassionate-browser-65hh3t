import "./styles.css";
import React, { useState, useEffect } from "react";
import Section from "./components/Section";
import Button from "./components/Button";
const tenureArr = [12, 18, 24, 36, 48];
export default function App() {
  const [totalAssetCost, setTotalAssetCost] = useState(0);
  const [intrestRate, setIntrestRate] = useState(1);
  const [processingFee, setProcessingFee] = useState(1);
  const [downPaymentPercentage, setDownPaymentPercentage] = useState(20);
  const [downPayment, setDownPayment] = useState(20);
  const [totalLoanAmount, setTotalLoanAmount] = useState(0);
  const [tenure, setTenure] = useState(12);
  // useEffect(() => {}, [downPayment]);
  function handleProcessingFee(e) {
    console.log("clicked handleProcessingFee");
    if (!totalAssetCost) return;

    if (e.target.value >= 0 && e.target.value <= 100) {
      setProcessingFee(e.target.value);
    } else {
      alert("processing fee can't be more then 100% of total asset cost");
    }
  }
  function handleDownPayment(e) {
    console.log("clicked handleDownPayment");
    if (!totalAssetCost) return;

    setDownPayment(e.target.value);
    handleTotalLoanAmount(e);
  }
  function handleLoanAmount(e) {
    console.log("clicked handleLoanAmount");
    if (!totalAssetCost) return;
    setTotalLoanAmount(e.target.value);
  }

  function handleTotalDownPayment() {
    const dp = (totalAssetCost * downPaymentPercentage) / 100;

    return dp;
  }
  function handleTotalLoanAmount(e) {
    // ((P * R * (1 + R) ** N) / (1 + R) ** N )- 1;
    const p =
      totalLoanAmount - handleTotalDownPayment() + totalLoanAmount * 0.01;
    const numerator = p * intrestRate * (1 + intrestRate) ** (tenure / 12);
    const denominator = (1 + intrestRate) ** (tenure / 12);
    const emi = numerator / denominator - 1;
    setTotalLoanAmount(e.target.value);
    return emi;
  }

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>

      <Section
        label={"Total Asset Cost"}
        type="text"
        style={style}
        val={totalAssetCost}
        onChange={(e) => setTotalAssetCost(e.target.value)}
      />
      <Section
        label={"Intrest rate (in %)"}
        type="text"
        style={style}
        val={intrestRate}
        onChange={(e) => {
          if (!totalAssetCost) return;
          if (e.target.value >= 0 && e.target.value <= 100) {
            setIntrestRate(e.target.value);
          } else {
            alert("enter the value between 1- 100");
          }
        }}
      />
      <Section
        label={"Processing Fee (in %)"}
        type="text"
        style={style}
        val={processingFee}
        onChange={handleProcessingFee}
      />

      <div className={"lables"}>
        <label>totalDownPayment - {handleTotalDownPayment()}</label>
      </div>

      <Section
        label={"DownPayment -"}
        type="range"
        style={style}
        min={0}
        max={1000}
        val={downPayment}
        onChange={handleDownPayment}
      />
      <div className={"lables"}>
        <label>{"0%"}</label>
        <label>{(downPayment / tenure).toFixed(0)}</label>
        <label>{"100%"}</label>
      </div>

      <div className={"lables"}>
        <label>total Loan Amount - {totalLoanAmount}</label>
      </div>

      <Section
        label={"LoanAmount -"}
        type="range"
        style={style}
        min={0}
        max={1000}
        val={totalLoanAmount}
        onChange={handleTotalLoanAmount}
      />
      <div className={"lables"}>
        <label>{"0%"}</label>
        <label>{totalLoanAmount}</label>
        <label>{"100%"}</label>
      </div>

      <div className="TenureContainer ">
        {tenureArr.map((num) => {
          return (
            <Button
              key={num}
              val={num}
              tenure={tenure}
              onClick={() => {
                setTenure(num);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
const style = {
  display: "flex",
  flexDirection: "column",
  marginBlock: "1.5rem",
  // justifyContent: "start",
  // alignItems: "center",
  rowGap: ".3rem",
};
