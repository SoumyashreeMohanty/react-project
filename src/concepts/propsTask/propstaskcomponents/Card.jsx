import React from 'react'

 const Card = ({data}) => {
    const {username}=data
  return (
    <div>
        <h1>{username}</h1>
    </div>
  )
}
export default Card