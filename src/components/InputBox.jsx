import react ,{useId} from 'react';


function InputBox({
    label,         // The labels that is from /to
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions=[],
    selectCurrency="usd",
    amountDisable=false,
    currencyDisable=false,
    
    className = "",
}) {
   
const amountInputId= useId();   // Will provide a unique Id for labels 
    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}> 
         {/* // This is to take CSS from user ; kept empty otherwise */}
            <div className="w-1/2">
                <label  htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                 {label}    {/*    Now this label data will come from variable */}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => {onAmountChange && onAmountChange(Number(e.target.value))}} 
                    // Sometimes the target.value is returned in string so parse it into number . && to check if available
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={ (e) => onCurrencyChange && onCurrencyChange(e.target.value)} // Here  don't change it to number
                    disabled={currencyDisable}
                >
                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency}>      {/* Always use keys when using a loop in react or performance may dergrade*/}
                            {currency}
                        </option>
                    ))}
                       
                
                </select>
            </div>
        </div>
    );
}

export default InputBox;
