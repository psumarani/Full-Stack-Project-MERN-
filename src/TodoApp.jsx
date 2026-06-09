import React from 'react'
import { useState } from 'react'

function TodoApp() {

    const [todoList,setTodolist]=useState([]);
    const [enterdtodo,setEnteredtodo]=useState("");

    function handletodochange(e){
        setEnteredtodo(e.target.value);
    }
    function handleAddTodo(){
        setTodolist((oldval)=>([...oldval,enterdtodo]));
    }
    console.log("TOdo list array ",todoList);

    return (
        <div className='input-container'>
            <input type="text" name="" id="" placeholder='Enter Todo'  onChange={handletodochange}/>
            <button onClick={handleAddTodo}> Add todo task</button>

        {
            todoList.map((task)=>{
               return <div className='taskbox'>
                <p>{task}</p>
                <button className='delete-button' onClick={()=>{
                    const filteredTask=todoList.filter((i)=>{
                        return i!==task;
                    });
                    setTodolist(filteredTask);
                }}>Delete</button>
               </div>
            })
        }

        </div>
    )
}

export default TodoApp
