import { useState } from "react";
import CoverterCard from "./components/CoverterCard";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BDT");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);
  function swap() {
    const temp = from;
    setFrom(to);
    setTo(temp);

    setConvertedAmount(amount);
    setAmount(convertedAmount);
  }
  function convert() {
    console.log(currencyInfo)
  if (!currencyInfo[to]) return;
  setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
}
  return (
    <div className="min-h-screen w-full flex justify-center bg-black text-white items-center p-4">
      <div className="max-w-100 p-4 rounded-2xl w-full border border-gray-400">
        <CoverterCard
          currencyType={from}
          currencyOptions={options}
          label={"From"}
          setCurrencyType={setFrom}
          amount={amount}
          setAmount={setAmount}
        />
        <div className="w-full my-2 flex justify-center items-center">
          <button
            onClick={swap}
            className="px-6 hover:bg-green-600 transform-colors duration-150 py-2 cursor-pointer rounded font-bold bg-green-500 text-white"
          >
            Swap
          </button>
        </div>
        <CoverterCard
          currencyType={to}
          setCurrencyType={setTo}
          amount={convertedAmount}
          amountDisabled={true}
          label={"To"}
          currencyOptions={options}
          setAmount={setConvertedAmount}
        />
        <button
          onClick={convert}
          className="py-3 w-full bg-blue-500 my-4 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors duration-150"
        >
          Convert {from} to {to}
        </button>
      </div>
    </div>
  );
}

export default App;
