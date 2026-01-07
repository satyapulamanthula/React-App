import React, {useState} from "react";
import Component2 from "./Component2";
import Model from "./Model";

function Component1(){
    let [showmodel, updateModel] = useState(false)
    
    function hidemodelpopup(){
        updateModel(false);
    }
    function displaymodel(){
        updateModel(true);
    }
    return(
        <div style={{width:300, position:'relative'}}>
            <h2>This the Component1</h2>
            <p>This Component 1 Paragraph</p>
            <Component2></Component2>
            <button onClick={displaymodel}>Show model</button>
            <Model showModal={showmodel} hideModal={hidemodelpopup}></Model>
        </div>
    )
}
export default Component1;