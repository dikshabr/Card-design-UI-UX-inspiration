import React from 'react'
import {ImageDown} from 'lucide-react'
import { Video } from 'lucide-react'
import { Eye } from 'lucide-react'
import { SplinePointer } from 'lucide-react'
import { UserPen } from 'lucide-react'

const App = () => {
  return (
    <div className='parent'>
      <div className='card'>
        <div className='part1'>
          <img src="https://i.pinimg.com/736x/14/8e/91/148e915885d38b878962492c288149f9.jpg" alt="" />
        </div>
        <div className='part2'>
          <h2>Fashion Style-Shopping  <span>140 Orders</span></h2>
          <h4>9 apr 2025</h4>
          <h5> <span>Fun</span> <span>Fashion</span> <span>Sale</span></h5>
          
        </div>
        <div className='part3'>
          <h2>You Earn </h2>
          <h1>Rs 1,56,408</h1>
          <button> <UserPen size={12} /> I'm interested </button>
        </div>
        <div className='part4'>
           <h1>Our Expectation </h1>
           <div className='row'>
             <p> <ImageDown size={12} /> 86  <br /> Image</p>
             <p> <Video size={12} /> 24  <br />Video</p>
             <p> <Eye  size={12}/> 10M <br /> Views</p>
             <p> <SplinePointer size={12}/> 34K  <br /> Clicks</p>
           </div>
         </div>
      </div>
      
    </div>
  )
}

export default App
