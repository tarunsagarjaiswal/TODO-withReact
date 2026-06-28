import { useEffect, useState } from 'react'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'

function App() {
  const [data, setData] = useState({title: "", desc: ""})
  
  const [todo, setTodo] = useState([]);

  function click(e) {
      // Prevents the browser's default behavior (useful if this was inside a <form>)
      e.preventDefault();
      if(data.title != "" && data.desc != "") {
          setTodo([...todo, data])
      
      // 2. Immediately save that exact same new array to localStorage
      // Note: We create the array inline again here so it has the freshest data
      saveToLocalStore([...todo, data]);
      }
      else {
        alert("filling both fields is neccessary")
      }
      
      
  }

  function deletee(idx) {
      // ⚠️ REACT ANTI-PATTERN NOTE: splice() modifies the original array directly (mutation).
      // Your code successfully works because you use [...todo] on the next line to force a render,
      // but the strict "React way" is to use .filter() so you never alter the original array.
      todo.splice(idx, 1);
      
      // Force React to re-render by handing it a fresh copy of the mutated array
      setTodo([...todo]);
      
      // Save the updated list to localStorage
      saveToLocalStore(todo);

  }
 
  // HELPER: Takes a JavaScript array, turns it into a JSON string, and saves it
  function saveToLocalStore(localTodo) {
    localStorage.setItem("todos", JSON.stringify(localTodo));
  } 

  // HELPER: Reads the string from local storage and turns it back into a JavaScript array
  function getFromLocalStore(){
      let data = JSON.parse(localStorage.getItem('todos'));
      
      // Fallback: If there is nothing in local storage yet (first time load), default to an empty array
      if(data == null)  data = [];

      setTodo(data);
  }

  // LIFECYCLE HOOK: The empty bracket [] at the end means this runs exactly ONCE when the app first loads.
  // It fetches the saved todos so your list persists after a page refresh.
  useEffect(() => {
      getFromLocalStore();
  }, [])

  return (
    <div className='w-screen min-h-screen bg-[#5791ba] text-[#ffffff] flex flex-col items-center gap-7 py-10'>
        <div className='flex flex-col items-center gap-5 '>
          <h1 className='text-5xl text-[#f8f857] max-sm:text-4xl'>___TODO APP___</h1>
          <input className='bg-slate-700 p-[0.5rem] w-[17rem] text-start' 
            name='title' 
            type="text"
            value={data.title} 
            placeholder='enter title' 
            onChange={(e) => setData((prev) => ({...prev, [e.target.name]: e.target.value}))}
          />

          <input className='bg-slate-700 p-[0.5rem] w-[17rem] text-start' 
            name='desc' 
            type= "text" 
            value={data.desc}
            placeholder='enter desc..' 
            onChange={(e) => setData((prev) => ({...prev, [e.target.name]: e.target.value}))}
          />
          
          <button onClick={click} className='bg-[#c662f1] px-2 py-1 rounded-3xl'>..ADD TODO..</button>
        </div>

        <div className='flex flex-col gap-3'>
          {
            todo.map((it, idx) => 
                // ⚠️ NOTE ON KEYS: Using the map index (idx) works, but if you delete items 
                // from the middle of a list, it can confuse React. Unique IDs (like Date.now()) are safer!
                <div key={idx + 1} className='bg-[#7f942c] large:w-[40rem] med:w-[30rem] small:w-[15rem] flex justify-between px-5 py-[0.6rem] flex-wrap'>
                  <div className='flex flex-col gap-2 w-[10rem]'>
                  <div className='flex'>
                  <p className='text-3xl'>{idx + 1}. </p>
                  <h2 className='text-3xl'>{it.title}</h2>
                  </div>
                     <p className=' large:w-[24rem] med:w-[17rem] small:w-[11rem] opacity-80'>{it.desc}</p> 
                  </div>
                  
                  <button className='bg-red-500 h-[2.5rem] px-3 mt-2 text-lg rounded-xl' onClick={() => deletee(idx) }>Delete
                    <i class="bi bi-trash3 pl-2"></i>
                  </button>
                </div>
            )
          }
        </div>
    </div>
  )
}

export default App