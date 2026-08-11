import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);

    const increment = () => {
        setCount(count + step);
    };

    const decrement = () => {
        setCount(count - step);
    };

    const reset = () => {
        setCount(0);
        setStep(1);
    };

    const handleStepChange = (e) =>{
        const value = Number(e.target.value);
        setStep(value);
    };

    const getColor = () => {
        if(count>0) return "green";
        if(count<0) return "red";
        return "black";
    };

    return (
        <div className="counter">
            <h1>Counter App</h1>

            <div style={{color: getColor()}}>
                <h2>Count: {count}</h2>
            </div>

            <div>
                <label>Step Size:</label>
                <input 
                    type="number" 
                    value={step}
                    onChange={handleStepChange}
                    min='1'
                    max="10"                
                />
            </div>
            <div>
                <button onClick={decrement}>-{step}</button>
                <button onClick={reset}>Reset</button>
                <button onClick={increment}>+{step}</button>
            </div>
        </div>
    );
}

export default Counter;