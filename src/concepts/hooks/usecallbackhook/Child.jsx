import React from 'react'

const Child = ({data}) => {
  return (
    <div>
      <h1>child</h1>
       <button className='bg-blue-500' onClick={data}>delete</button>
    </div>
  )
}

export default React.memo(Child)