//Creating a custom hook
// Use Effect hook . WHy ?
// Some components need to stay connected to the network, some browser API, or a third-party library, 
// while they are displayed on the page. These systems aren’t controlled by React, so they are called external.

import { useEffect, useState } from "react";

// To connect your component to some external system, call useEffect at the top level of your component.
function useCurrencyInfo(currency){
    const [data,setData]= useState({}) // Default empty object so that it may not crash if API not works
    useEffect( ()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((response) => response.json())
        .then((response) => setData(response[currency])) // here setData will get a json so we need to use object.currency to access value so we have used square notation
        console.log(data);   
    }, [currency])
    console.log(data)
    
   
    return data;
}
export default useCurrencyInfo;