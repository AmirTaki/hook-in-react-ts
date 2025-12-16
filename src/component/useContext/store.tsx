import { createContext } from "react";

const initialState = {
    first: 'amir',
    last: 'taki'
}

export type UserState = typeof initialState

const UserContext = createContext<UserState>(initialState)

export default UserContext