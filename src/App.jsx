import React, { useState } from 'react'
import { X } from 'lucide-react';

 const App = () => {
  const [notes, setNotes] = useState('')
  const [description, setDescription] = useState('')
  const [recentNotes, setRecentNotes] = useState([])

  function submithandling(e){
    e.preventDefault()

    const copyrecentnotes = [...recentNotes]
    copyrecentnotes.push({notes,description})
    setRecentNotes(copyrecentnotes)
    console.log(recentNotes)
    
    setNotes('')
    setDescription('')

  }
  const deletenote=(idx)=>{
    const copyrecentnotes = [...recentNotes]
    copyrecentnotes.splice(idx,1)
    setRecentNotes(copyrecentnotes)
    }
  return (
   <div className='bg-black h-screen'>
   <div className='flex justify-between items-center w-full px-8 py-5'>
     <form
      onSubmit={submithandling}
      className='flex flex-col gap-8 lg:w-1/2 w-1/2'
    >
    <h1 className='font-bold text-3xl p-4 text-white shadow-2xs'>
    ADD Notes
  </h1>
      <input
        type="text"
        placeholder="enter the notes"
        className='bg-gray-800 p-4 text-lg text-white rounded w-full'
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <textarea
        placeholder="enter the description"
        className='bg-gray-800 p-4 text-lg text-white rounded w-full h-30'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className='bg-blue-500 text-white py-4 text-lg rounded font-bold w-1/3 active:scale-90'>
        ADD
      </button>
    </form>
      <div className='w-1/2 lg:w-1/2 ml-4 flex justify-end'>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW7tzg5d_pzRlsLo-IzByYAvI6skDRPgo0-g&s"
        className='w-[350px] object-contain'
      />
    </div>
  </div>
   <div className='h-full mt-4 bg-black border-t-2 border-gray-700 rounded-t-2xl'>
  <h1 className='font-bold text-3xl p-4 ml-6 text-white shadow-2xs'>
    Recent Notes
  </h1>

  <div className='flex flex-wrap gap-4 p-4 overflow-auto rounded-2xl '>
    {recentNotes.map(function(elem,idx){
      return <div key={idx} className='h-52 w-40 bg-gray-200  rounded-xl relative shadow-lg overflow-hidden'>
        <button onClick={() => deletenote(idx)} className='absolute top-1 right-2 cursor-pointer text-red-500 hover:text-red-700  active:scale-90'>
          <X size={30} strokeWidth={3} />
        </button>
        <h1 className='font-bold text-lg p-2 mt-6 border-b-4 border-gray-500 uppercase leading-tight break-words'>{elem.notes}</h1>

        <p className='text-sm p-2 leading-tight break-words overflow-auto max-h-24'>{elem.description}</p>
         </div>

    })}

   </div>
   
  </div>
</div>
  )
}
  
  
export default App
