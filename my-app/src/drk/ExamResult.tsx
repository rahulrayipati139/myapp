import React from 'react'

import './exam.css'

export default function ExamRes() {
  return (
    <div>


<form className='varun'>
  <div className="mb-3">
    <input 
    type="text" 
    placeholder='enter roll no'
    className="form-control" id="exampleInputEmail1"
     aria-describedby="emailHelp" />
    </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>



    </div>
  )
}