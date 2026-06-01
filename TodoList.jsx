
import { useState } from "react";

function TodoList()
{
    const [todos, setTodos] = useState(["Wake up", "Go to work", "Exercise"]);
    const [input, setInput] = useState("");
    const [updateValue, setUpdateValue] = useState("");
        
    
    
    function handleInputChange(event)
        {
            setInput(event.target.value);
                       

        }
        function handleDeleteTodo(index)
        {
            const newTodos = [...todos];
            newTodos.splice(index, 1);
            setTodos(newTodos);

        }
       
        function editUpdate(index, todo)
       {
        setUpdateValue(index);
        setInput(todo);
        
       }

       
       function handleUpdate()
       {
        if(updateValue == 0 || updateValue)
        {
            const newTodos = todos.map((todo, index) => (index === updateValue ? input : todo));
            setTodos(newTodos); 
            setInput("");
            setUpdateValue(null);
            
        }
        else
            {
            setTodos([...todos, input]);
            setInput("");
            }
       }



      

       
    

  
    return(
        <>
        <div className="todolist"> 
        <h1>Todo List</h1> 
        <div className="input-section" >
            <input type="text" value={input} onChange={handleInputChange} placeholder="Add a new todo" />
            <button onClick={handleUpdate} >{ updateValue == 0 || updateValue ? "Update" : "Add"}</button><br />
           
        </div>  
    <div className="todo-list">
        <ol>
            {
                todos.map((todo, index) => (
                    <li key={index}>
                      {todo}
                        <button className="delete-btn" onClick={() => handleDeleteTodo(index)}>Delete</button>

                        <button className="update-btn" onClick={() => editUpdate(index, todo)}>Update</button>
                        
                        
                       </li>
                ))
            }
        </ol> 
        </div>

    </div>
        </>
    );

}   
 
export default TodoList;