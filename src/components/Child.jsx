import React from 'react'
import ChildTwo from './ChildTwo'

export default function Child(props) {
  return (
    <>
    <div className='bg-blue-300 p-10 h-full'>
        <h2>Hello I am child Component</h2>

    <h2>Hello {props.name}</h2>
    <ChildTwo name={props.name} handleClick={props.handleClick}/>
    </div>
    </>
  )
}
