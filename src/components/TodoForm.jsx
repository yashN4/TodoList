import React,{useEffect, useState} from 'react'

const TodoForm = ({addTodo}) => {
    const [value , setValue] = useState("");

    // useEffect(() => {
    //  // Simulate handleSubmit logic
    //     addTodo(value);
    //   }, []);
    

    const handleSubmit = e =>{
        //by default when you submit form the page reloads
        // so we added preventdefault func
        e.preventDefault();
        //this is how we pass value from state to todo wrapper
        addTodo(value)

        // to empty the value once submitted
        setValue("")
    }

  return (
    <form className='TodoForm' onSubmit={handleSubmit}>
      <input type='text'  className='todo-input'
      value={value}
      placeholder='what is task today? ' 
      onChange={(e) => setValue(e.target.value)} />

      <button type='submit' className='todo-btn'>
        Add TASK
      </button>
      
    </form>
  )
}

export default TodoForm
