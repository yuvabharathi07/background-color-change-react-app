import React from 'react'

const Header = (props) => {
  return (
    <div className='container-fluid mt-2' >
        <h4 className='text-center bg-danger text-light py-1' >{props.title}</h4>
    </div>
  )
}

export default Header