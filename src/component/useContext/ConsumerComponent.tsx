import { useContext } from "react"
import UserContext from "./store"
import type { UserState } from "./store"

const ConsumerComponent = () => {
    // const user: UserState =  useContext(UserContext)
    const user =  useContext<UserState>(UserContext)
    
    return (
        <div className="flex flex-col">
            <h3>First: {user.first}</h3>
            <h3>Last: {user.last}</h3>
        </div>
    )
}

export default ConsumerComponent;