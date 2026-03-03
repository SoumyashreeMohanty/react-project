import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'

const HOC = () => {
  return (
    <div>
        <PetrolPump>
           <Bike name="Rx100"/>
         </PetrolPump>

      
        <Bike name="splender"/>

      
    </div>
  )
}

export default HOC