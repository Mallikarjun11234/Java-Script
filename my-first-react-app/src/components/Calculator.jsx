import { useState } from "react";

function Calculator(){
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);

    return (
        <div>
            <input 
                label = "Number 1"
                value={num1}
                onChange={setNum1}
            />
            <input 
                label = "Number 2"
                value={num2}
                onChange={setNum2}
            />
            <Display result={num1 + num2}/>
        </div>
    )
}

function Input({label, value, onChange}){
    return (
        <div>
            <lable>{label}:</lable>
            <input
                type="number"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
            />
        </div>
    )
}

function Display({result}){
    return <h3>Result: {result}</h3>
}
export default Calculator;