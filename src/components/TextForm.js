// import React, {useState} from 'react'

// export default function TextForm(props) {
//     const handleUpClick =()=>{
//         console.log("UpperCase Clicked");
        
//     }
//     const handleOnChange =()=>{
//         console.log("Onchange was Clicked");
        
//     }
//     const [text, setText] = useState('Enter the text here');
//     // text = "new text"; //wrong way to change the text
//     // setText("new text"); //correct way to change the text
//   return (
//     <div>
//     <div claaName="mb-3">
//     <h1>{props.heading} </h1>
//     {/* <label for="myBox" claaName="form-label">Example textarea</label> */}
//     <textarea className="form-control" value = {text} onChange="handleOnChange" id="myBox" rows="10"></textarea>
//     <button className = "btn btn-primary" onClick={handleUpClick}>Convert to UpperCase</button>
//     </div>
//     </div>
//   )
// }
import React, {useState} from 'react';

export default function TextForm(props) {
    const [text, setText] = useState('Enter the text here');

    const handleUpClick = () => {
        console.log("UpperCase Clicked "+text);
        // setText("text is updated")
        let newText = text.toUpperCase();
        setText(newText);
    }

    const handleOnChange = (event) => {
        setText(event.target.value);
        console.log("Onchange was triggered");
    }

    return (
        <div>
            <div className="mb-3">
                <h1>{props.heading}</h1>
                <textarea
                    className="form-control"
                    value={text}    
                    onChange={handleOnChange}
                    id="myBox"
                    rows="10"
                ></textarea>
                <button className="btn btn-primary" onClick={handleUpClick}>
                    Convert to UpperCase
                </button>
            </div>
        </div>
    );
}
