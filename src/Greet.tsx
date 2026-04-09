type GreetProps={
    name:string
    years?:number
}
function Greet(props:GreetProps){

    return (
        <>
        <h1>Greeting {props.name} </h1>
        {props.years}
        </>
    )
}
export default Greet;
