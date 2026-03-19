import { useEffect, useState } from "react";

export default function useCurrencyInfo(currency) {
  const [currencyData, setCurrencyData] = useState({});
  useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch(
        `https://v6.exchangerate-api.com/v6/647235c70311b0e5b776e15b/latest/${currency}`
      );
      const data = await response.json();
      setCurrencyData(data["conversion_rates"]);
    } catch (error) {
      console.error("Error fetching currency data:", error);
    }
  };

  fetchData();
}, [currency]);
  return currencyData;
}
