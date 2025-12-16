import { useState } from "react";
import UserContext from "./store";
import type { UserState } from "./store";
import ConsumerComponent from "./ConsumerComponent";


const UseContextComponent = () => {
    const [user, setUser] = useState<UserState>({
        first:'Amir',
        last: 'Taki'
    })
    return (
        <UserContext.Provider value = {user}>
            <ConsumerComponent />
            <button
                onClick={() => {
                    setUser ({
                        first: 'Mani',
                        last: 'Rahnama'
                    })
                }}
            >
                Change Context
            </button>
        </UserContext.Provider>
    )
}
export default UseContextComponent;