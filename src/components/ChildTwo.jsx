import React from 'react'
import ChildThree from './ChildThree'

export default function ChildTwo(props) {
  return (
    <>
    <div className='bg-green-300 p-10 h-full'>
        <h2>hello i am ChildTwo</h2>

    <div>ChildTwo</div>
    <ChildThree name={props.name} handleClick={props.handleClick}/>
    </div>
    </>
    
  )
}
