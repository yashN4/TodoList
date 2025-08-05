import React,{useEffect, useState} from 'react'

const EditTodoForm = ({editTodo , task}) => {
    const [value , setValue] = useState(task.task);

    // useEffect(() => {
    //  // Simulate handleSubmit logic
    //     addTodo(value);
    //   }, []);
    

    const handleSubmit = e =>{
        //by default when you submit form the page reloads
        // so we added preventdefault func
        e.preventDefault();
        //this is how we pass value from state to todo wrapper
        editTodo(value ,task.id)

        // to empty the value once submitted
        setValue("")
    }

  return (
    <form className='TodoForm' onSubmit={handleSubmit}>
      <input type='text'  className='todo-input'
      value={value}
      placeholder='Edit task? ' 
      onChange={(e) => setValue(e.target.value)} />

      <button type='submit' className='todo-btn'>
        UPDATE TASK
      </button>
      
    </form>
  )
}


export default EditTodoForm
