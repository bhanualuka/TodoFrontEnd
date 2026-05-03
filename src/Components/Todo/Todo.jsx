import { useState } from "react";
import "./Todo.css";
import axios from "axios";
import { BASE_URL } from "../../utilis/Constants/constants";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo } from "../../utilis/RTK/Slices/todoSlice";

const Todo = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const firstName = user?.firstName;

  const todos = useSelector((store) => store.todo);
  console.log(todos);

  const handleTodo = async () => {
    setText("");

    try {
      const res = await axios.post(
        BASE_URL + "todo/post",
        {
          text,
        },
        {
          withCredentials: true,
        },
      );
      console.log(res);

      dispatch(addTodo(res.data.data));
    } catch (err) {
      console.log("Something went Wrong:" + err.message);
    }
  };

  const handleDelete = async (todoId) => {
    try {
      const res = axios.post(
        BASE_URL + "todo/delete/" + todoId,
        {},
        {
          withCredentials: true,
        },
      );
      dispatch(removeTodo(todoId));
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="todo-container">
        <div className="todo-card">
          <h2 className="todo-heading">
            Welcome, <span className="username">{firstName}</span>
          </h2>

          <div className="todo-input-section">
            <input
              type="text"
              placeholder="Enter your task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button onClick={handleTodo}>ADD</button>
          </div>
        </div>
      </div>

      <div className="todos">
        {todos.length > 0 ? (
          todos.map((todo) => {
            return (
              <div className="todo-item" key={todo._id}>
                <span className="todo-text">{todo.text}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(todo._id)}
                >
                  Delete
                </button>
              </div>
            );
          })
        ) : (
          <h2 className="empty-text">Add tasks to see here...</h2>
        )}
      </div>
    </>
  );
};

export default Todo;
