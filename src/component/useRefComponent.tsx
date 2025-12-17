import { useRef } from "react";

const UseRefComponent = () => {
    // const inputRef = useRef<HTMLInputElement>(null!)
    const inputRef = useRef<HTMLInputElement | null>(null)
    return(
        <div className="">
            <input 
                ref = {inputRef}
                type="text" className="border-2 px-2 py-3"
            />
        </div>
    )
}
export default UseRefComponent;