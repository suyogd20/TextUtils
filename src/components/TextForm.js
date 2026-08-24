import React from 'react'
import { useState } from 'react'


export default function TextForm(props) {

    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked." + text);
        let newText = text.toUpperCase();   
        setText(newText);
        props.showAlert("Converted to Uppercase!!", "success")
    }


    const handleLoClick = ()=>{
        // console.log("Uppercase was clicked." + text);
        let newText = text.toLowerCase();   
        setText(newText);
        props.showAlert("Converted to Lowercase!!", "success")

    }


    const handleOnChange = (event)=>{
        setText(event.target.value);
        // props.showAlert("Cleared the text!!", "success")
    }

    const handleClearClick = ()=>{
        let newText = '';
        setText(newText);
        props.showAlert("Cleared the text!!", "success")
    }

    const handleInvertCase = ()=>{
        let newText = text
            .split("")
            .map(ch => 
                ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()
            )
            .join("");
        setText(newText);
        props.showAlert("Text is inverted!!", "success")

    }

    const [text, setText] = useState('');
    return (
        <>
        <div className = "container" style = {{color : props.mode === 'dark' ? 'white': '#06094c'}}>
                <h1 className='mv-4'>{props.heading}</h1>
           
            <div className="mb-3">
            <textarea className="form-control" value={text} onChange = {handleOnChange} style = {{backgroundColor : props.mode === 'dark' ? '#13466e': 'white',color : props.mode === 'dark' ? 'white': 'black' }} id="myBox" rows="8"></textarea>
            </div>
            <button disabled = {text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to Uppercase</button>
            <button disabled = {text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>Convert to Lowercase</button>
            <button disabled = {text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>Clear text</button>
            <button disabled = {text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleInvertCase}>Invert Case</button>
        </div>

       <div className="container my-2"
     style={{color : props.mode === 'dark' ? 'white' : '#06094c'}}>
            <h1>Your text summary</h1>
            <p>{text.split(" ").filter((element) => {return element.length!== 0}).length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").filter((element) => {return element.length!== 0}).length} Minutes to read</p>
            <h2>preview</h2>
            <p>{text.length> 0?text :"Nothing to preview"}</p>
        </div>
        </>
    )
}
