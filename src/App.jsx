import { useState, useEffect } from 'react';
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from "uuid";
import { FiEdit, FiTrash2 } from "react-icons/fi";



function App() {



  const [todo, setTodo] = useState("")
  // const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("todos")) || [])
  const [todos, setTodos] = useState(() => {   // This reads localStorage only once when the component loads.
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [error, setError] = useState("");
  const [toggleFinishe,setToggleFinishe] = useState(false)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const handleAdd = () => {
    if (!todo.trim()) {
      setError("Please enter a todo");
      return;
    };

    // const text = document.querySelector.
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("");
    console.log(todo)

  }

  const handleDelete = (e) => {
    let id = e.currentTarget.name;
    let newTodos = todos.filter((item) => item.id !== id);

    setTodos(newTodos)

  }

  const handleEdit = (e) => {
    let id = e.currentTarget.name;

    let newTodos = todos.filter((item) => item.id !== id);
    let newTodo = todos.find((item) => item.id === id);
    setTodo(newTodo.todo)

    if (!newTodo) return;
    setTodos(newTodos)

  }

  const handleChange = (e) => {
    setTodo(e.target.value)
    setError("");
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    })
    let newTodos = [...todos];

    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);

  }


  return (
    <>


      <Navbar />
      <div className='max-w-xl container mx-auto my-5 rounded-xl p-5 bg-violet-200 min-h-[80vh]'>
        <div className='addTodo my-5'>
          <h1 className='text-2xl font-bold text-center mb-3'>iTask - Manage your todos at one place </h1>
          <h2 className='text-lg font-bold '>Add a Todo</h2>
          <div className='flex'>
          <input value={todo} onChange={handleChange} className='bg-white w-full p-1.5 rounded-xl' type="text" />
          <button onClick={handleAdd} className='bg-violet-800 text-white hover:bg-violet-950 p-3 py-1 rounded-lg mx-2 md:mx-4'>Add</button>
          </div>
          {error && (
            <p className="text-red-500  text-sm">
              {error}
            </p>
          )}
        </div>
        <div className="flex gap-2">
        <input type="checkbox" name="" id="" onClick={()=>{
          setToggleFinishe(!toggleFinishe)
        }}/>
        <label htmlFor="show">Show Finished</label>
        </div>
        <br />
        <hr />
        <br />
        <h2 className='text-lg font-bold '>Your Todos</h2>

        <div className='todos '>
        {todos.length===0 && <div className='m-5'> No Todo to display</div>}
          {todos.map(item => {
            return(toggleFinishe || !item.isCompleted)&& <div key={item.id} className='todo flex my-2 justify-between   ' >
              <div className='flex gap-3 wrap-anywhere '>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-9 ">
                <button name={item.id} onClick={handleEdit} className='bg-violet-800 text-white hover:bg-violet-950 p-4 py-2 rounded-lg mx-1'><FiEdit /></button>
                <button name={item.id} onClick={handleDelete} className='bg-red-600 text-white hover:bg-red-800 p-4 py-2 rounded-lg mx-1'><FiTrash2 /></button>
              </div>

            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
