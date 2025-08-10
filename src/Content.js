import React from 'react'

const Content = (props) => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <div className="border p-4 text-center mb-3" style={{ width: '500px', backgroundColor: props.color }}>
            <p style={{color: props.textColor, fontWeight: 'bold'}} >{ (props.color === '' ? 'Empty Value' : props.color )}</p>
            {/* <p style={{color: props.textColor, fontWeight: 'bold'}} >{ (props.color)}</p> */}
        </div>
        <input className='form-control w-25 my-2' type="text" name="colorInput" id="color-input" autoFocus value={props.color} onChange={(e) => props.setColor(e.target.value) } />
        <button className="btn btn-primary" type="button" onClick={(e) => (props.textColor === 'black' ) ?  props.setTextColor('white') :  props.setTextColor('black') } >Toggle Text Color</button>
    </div>
  )
}

export default Content