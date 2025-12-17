

interface product <T>{
    items: Array<T>,
    render: (i: T) => React.ReactNode
}


export const List = <T,> ({items, render}: product<T>): React.ReactNode  => {
    return(
        <ul>
            {items.map((item, i) => (
                <li key = {i}>
                    {render(item)}
                </li>
            ) )}
        </ul>
    )
}

const EventMoreREactComponent = () => {
    return (
        <div>
            <List items = {['a', 'b', 'c', 'd']} render = {(str) => <strong>{str}</strong>} />
        </div>
    )   
}
export default EventMoreREactComponent