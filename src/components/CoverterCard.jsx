const CoverterCard = ({
  label,
  amount,
  setAmount,
  currencyType,
  amountDisabled,
  setCurrencyType,
  currencyOptions,
}) => {
  return (
    <section className="flex  border-gray-500 border rounded-2xl p-4 flex-col">
      <div className="w-full flex justify-between mb-7 items-center">
        <p className="text-gray-500">{label}</p>
        <p className="text-gray-500">Currency Type</p>
      </div>
      <div className="flex justify-between items-center font-bold">
        <input
          type="text"
          className="outline-none"
          value={amount}
          disabled={amountDisabled}
          onChange={(e) => {
            const val = e.target.value;
            if (/^\d*\.?\d*$/.test(val)) {
              setAmount(Number(val));
            }
          }}
        />
        <select className="bg-black" value={currencyType} onChange={(e) => setCurrencyType(e.target.value)}>
            {currencyOptions.map((currencyOption) => (
                <option value={currencyOption} key={currencyOption}>{currencyOption}</option>
            ))}
        </select>
      </div>
    </section>
  );
};

export default CoverterCard;
