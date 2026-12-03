import React from 'react'

const App = () => {
  return (
    <div className='bg-[linear-gradient(159deg,#659fb6,#64e4d3)] h-screen w-full flex justify-center items-center rounded relative'>
      <img src="/myfolder/myphoto5.jpg" className='h-screen w-full object-cover fixed top-0 right-0' alt="" />
      <div id='box' className=' h-110 w-8/12 rounded-2xl relative '>
        <div className='text-center py-5 font-bold bg-[rgba(255,255,255,0.2)] rounded-2xl'>
          <h3 className='text-2xl '>AI CHAT</h3>
        </div >
        <div className='overflow-y-auto my-2  h-70 rounded-2xl [&::-webkit-scrollbar]:hidden'>
        <h1>hlo</h1> 
               <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1> 
                      <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1> 
                             <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1> 
                                    <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1>        <h1>hlo</h1> 
                                           <h1>hlo</h1> 
                                                  <h1>hlo</h1>        <h1>hlo</h1> 
        
        </div>
        <footer className='absolute bottom-0 py-5 px-4   w-full rounded-2xl '>
          <div className='bg-[rgba(255,255,255,0.2)] flex px-3 py-3.5 rounded-3xl'>
          <input type="text" className='bg-transparent w-full px-2 outline-0'  placeholder='write your message'/>
          <button className='bg-[rgba(255,255,255,0.3)] px-6 py-2 rounded-2xl font-bold'>Send</button>
          </div>       
        </footer>
             
      </div>
    </div>
  )
}

export default App