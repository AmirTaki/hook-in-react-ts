export interface HeadingProps {title: string}

export const Heading =  ({title}: HeadingProps ) => {
    return (<div>
        {title}
    </div>)
}

const EventMoreREactComponent = () => {
    return (
        <div>
            <Heading title = 'Hello' /> 
        </div>
    )   
}
export default EventMoreREactComponent