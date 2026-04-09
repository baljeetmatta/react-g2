import React from "react"
type GreetClassProps={
    name:string
}
class GreetClass extends React.Component<GreetClassProps>
{
    render()
    {
        return (
            <>
            <h1>Greeting</h1>
        <div>{this.props.name}</div>
            </>
        )
    }
}
export default GreetClass;