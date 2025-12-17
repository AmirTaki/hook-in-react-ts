import { useEffect, useState } from "react";


interface POST {
    userId: number, 
    id: number, 
    title: string,
    body: string
}

interface IFetch<T>  {
    data: T | null,
    done: boolean
} 

const useFetchData = <payload,> (url: string): IFetch<payload> => {
    const [data, dataSet] =  useState<payload | null>(null)
    const [done, doneSet] = useState<boolean>(false)

    useEffect(() => {
        fetch(url)
            .then(resp => resp.json())
            .then((d: payload | null) => {
                dataSet(d)
                doneSet(true)
            })
    }, [url])

    return {data, done}
}

const CustomHookComponent = () => {
    const {data, done} = useFetchData<Array<POST>>("https://jsonplaceholder.typicode.com/posts")
    return(
        <div className="">
            {done && data?.map((d: POST) => {
                return(
                    <div key = {d.id} className="flex flex-col ">
                        <h3>ID : {d.id}</h3>
                        <h2>Title: {d.title}</h2>
                        <p>Caption: {d.body}</p>
                        <hr />
                    </div>
                )
            })
        }</div>
    )
}
{}
export default CustomHookComponent;