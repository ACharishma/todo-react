import './App.css'
import { useState } from 'react'

function App() {
    let [todoInput, updateInput] = useState("test")
    let [todolist, updatetodos] = useState([
        {
            id: 1, task: 'learn react'
        },
        {
            id: 2, task: 'learn angular'
        },
        {
            id: 3, task: 'java'
        }
    ])
    let nextId = todolist.lenght + 1
    function addNewTodo() {
        if (todoInput === "") {
            alert("add some task")
        } else {
            let newTools = [
                ...todolist,
                {
                    id: nextId,
                    task: todoInput
                }]
            updatetodos(newTools)
            updateInput("")
        }

    }
    function deleteTodo(id) {
        let updatedTodo = todolist.filter((todo) => {
            return id !== todo.id

        })
        updatetodos(updatedTodo)
    }
    return (
        <div className="container mt-5 w-50">
            <h3 className='text-center'>Todo App using React</h3>
            <div className="input-group">
                <input className="form-control" type="text" value={todoInput} onChange={(e) => {
                    let task = e.target.value
                    updateInput(task)
                }} />
                <button className="btn btn-primary" onClick={addNewTodo}>Add</button>
            </div>
            <ul className="list-group mt-4">
                {todolist.map(
                    (todo) => {
                        return (
                            <li className="list-group-item"> <p>{todo.task}</p><button className="btn" onClick={() => { deleteTodo(todo.id) }}>❌</button></li>

                        )
                    })
                }
            </ul>
        </div>
    )
}
export default App;
