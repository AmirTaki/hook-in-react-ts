import { useReducer } from "react"
const initailState = { 
    counter: 100
}
type ACTIONTYPES = 
  | {type : "increment"; pyaload: number}
  | {type : "decrement"; pyaload: number}
  
const conterReducer = (state: typeof initailState, action : ACTIONTYPES) => {
    switch(action.type){
        case "increment" :
            return {...state, counter: state.counter + action.pyaload}
        case "decrement": 
            return {...state, counter: state.counter - action.pyaload}
        default : 
            throw new Error("Bad Action")
    }
}

const UseReducerComponent = () => {
    const [state, dispatch] =  useReducer(conterReducer, initailState)
    return (
        <div className="">
            <h3>{state.counter}</h3>
            <button onClick = {() => {
                dispatch({type:'increment', pyaload: 10})
            }}>
                Increment
            </button>
            <button onClick = {() => {
                dispatch({type:'decrement', pyaload: 5})
            }}>
                Decrement
            </button>

        
        </div>
    )
}

export default UseReducerComponent