import { useEffect, useState } from "react";

const UseEffectComponenet = () => {
    const [val, setVal]  = useState(1)
    useEffect(() => {
        const timer = window.setInterval(() => {
            setVal((prevVal) => (prevVal + 1))
        },1000)
        return () => window.clearInterval(timer)
    }, [])
    return (
        <div className="">
            {val}
        </div>
    )
}

export default UseEffectComponenet;