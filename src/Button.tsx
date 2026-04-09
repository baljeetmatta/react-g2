type ButtonProps={
    value:string
    click:(e:React.MouseEvent<HTMLButtonElement>)=>void;
}
const Button=(props:ButtonProps)=>{

    const clickHandler=()=>{
        alert("Called ");

    }
    return (
        <>
        <button onClick={props.click}>{props.value}</button>
        </>
    )
}
export default Button;