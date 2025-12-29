import React from 'react'
import './Props.css'
 export const args= { data:"hello props"}
const Props = () => {
   
  return (
 <>
    <h1>Props in React {args.data}</h1>
 </>
  )
}

export default Props
