import React, { useState } from "react";

const UseStateComponent = () => {
    const [arr, setArr] =  React.useState<Array<number>>([])
    const [name, setName] = useState <null | string> (null) 
    return (
        <div className="flex flex-col">
            <button
                onClick={() => setArr([...arr, arr.length + 1])}
            >Add to array</button>  
            {JSON.stringify(arr)}
          


            <button
                onClick = {() => setName('amir')} 
            >
                Set name
            </button>
            <h3>{JSON.stringify(name)}</h3>
        </div>
    )
}

export default UseStateComponent;