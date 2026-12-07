import { useState } from 'react';
import axios from 'axios';
import 'animate.css';
import { Helix } from "ldrs/react";
import "ldrs/react/Helix.css";

const API_KEY = 'myapikey'
const MODEL = "gemini-3.5-flash-lite"; // or check available models in AI Studio
const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const App = () => {
  const [userMsg, setUserMsg] = useState('')
  const [chat, setChat] = useState([])
  const [loader1, setLoader1] = useState(false)
  
  const submitFun = async (e)=> {
    try {
     e.preventDefault()
     setLoader1(true)
      setChat((prev)=>[
        ...prev,
        {
        sender : "me",
        message : userMsg,
        createdAt :new Date()
        }
      ])
          setUserMsg('')
     
      const payload = {
      contents: [
         {
          parts: [
          {
          text: `Answer this in short ${userMsg.trim()}`
        }
      ]
    }
  ]
}
    
    const options = {
      headers: {
        "X-goog-api-key": API_KEY
      }
    }
    const {data} = await axios.post(url,payload,options)
    
    console.log(data.candidates[0].content.parts[0].text)
         
      setChat((prev)=>[
        ...prev,
        {
        sender : "ai",
        message : data.candidates[0].content.parts[0].text,
        createdAt :new Date()
        }
      ])

  }
    catch {


    }
    finally {
      setLoader1(false)
    }

  }
  return (
    <div className='bg-[linear-gradient(159deg,#659fb6,#64e4d3)] h-screen w-full flex justify-center items-center rounded relative'>
      <img src="/myfolder/myphoto5.jpg" className='h-screen w-full object-cover fixed top-0 right-0' alt="" />
      <div id='box' className=' h-110 w-8/12 rounded-2xl relative '>
        <div className='text-center py-5 font-bold bg-[rgba(255,255,255,0.2)] rounded-2xl'>
          <h3 className='text-2xl text--500 hover:scale-105'>🤖 AI CHAT</h3>
        </div >
        <div className='overflow-y-auto my-2  h-70 rounded-2xl [&::-webkit-scrollbar]:hidden'>
            {chat.map((item,idx)=>(
                <div key={idx}>
                  {item.sender ===  "me" &&
                    <div className='flex justify-start animate__animated animate__fadeIn'>
                      <div className='bg-blue-400  w-fit max-w-6/12 px-4 py-2 rounded mx-2 my-1 animate__animated animate__fadeIn'>
                        {item.message}
                        
                      </div>
                    </div>
                  }
                  { item.sender === "ai" &&
                    <div className='flex justify-end animate__animated animate__fadeIn'>
                      
                      <div className='bg-green-400 w-fit max-w-6/12 px-4 py-2 rounded mx-2 my-1 animate__animated animate__fadeIn'>
                       {item.message}
                      </div>
                    </div>
                  }       

                </div>
            ))}
              {loader1 && <div className='w-full flex justify-end pr-2 items-center'>
                 <Helix size={20} color="blue" />
                  <div className='px-2 py-2 bg-[rgba(255,255,255,0.2)] rounded-xl'>typing...</div>
                   </div> }
        </div>
        <footer onSubmit={submitFun} className='absolute bottom-0 py-5 px-4   w-full rounded-2xl '>
          <form className='bg-[rgba(255,255,255,0.2)] flex px-3 py-3.5 rounded-4xl'>
          <input type="text" className='bg-transparent w-full px-2 outline-0'
          required
          onChange={(e)=>setUserMsg(e.target.value)}
          value={userMsg}  
          placeholder='write your message'/>
          <button className='bg-[rgba(255,255,255,0.3)] px-6 py-2 rounded-2xl font-bold'>Send</button>
          </form>       
        </footer>
             
      </div>
    </div>
  )
}

export default App