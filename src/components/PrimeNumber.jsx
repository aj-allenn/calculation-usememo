import { useState,useMemo } from "react";


function PrimeNumbers(){
    const [text,setText]= useState("");
    const numbers=Array.from({length:10000},(_, i) => i + 1);

    const isPrime=(num)=>{
        if(num<2) return false;
        for(let i=2;i<= Math.sqrt(num);i++){
            if(num % i===0) return false;
        }
        return true;
    };

    const primeNumbers= useMemo(()=>{
        console.log("calculating prime numbers");
        return numbers.filter(isPrime);
        
    },[numbers]);



    return(
         <div>
            <h2>Prime Numbers</h2>

            <input type="text" 
                   placeholder="Type here" 
                   value={text} 
                   onChange={(e)=>setText(e.target.value)}
                    />

            <p> Input:{text}</p>

            <p>Total Prime Numbers:{primeNumbers.length}</p>
         </div>
    );
}


export default PrimeNumbers;