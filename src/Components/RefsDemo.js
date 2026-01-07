import { useRef } from 'react';
import './RefsDemo.css';

function RefsDemo(){
    let nameInputRef = useRef();
    
    function showEventHandeler(){
        console.log(nameInputRef.current.value);
    }
    return(
    <>
        <span>Name : </span>
        <input id='inputid'  type='Text' ref={nameInputRef} />
        <button className="marginleft" onClick={showEventHandeler}>Show Name</button>
    </>
    )
}
export default RefsDemo;