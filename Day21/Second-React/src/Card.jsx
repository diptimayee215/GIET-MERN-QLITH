import React from 'react'

function Card() {
  return (
    <div className='p-2 bg-red-300'>
        <img scr={props.obj.img}alt=""/>
        <h3>Title</h3>
        <p>{props.obj.desc}</p>
    </div>
  )
}


export default Card