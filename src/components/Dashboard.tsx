import { useState } from "react";

type Status = "Pending" | "Completed";

type Todo = {
  id: number;
  data: string;
  status: Status;
};

const Dashboard = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoId, setTodoId] = useState(0);
  const [filter, setfilter] = useState<Status | "">("");

  function addTodo() {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), data: input, status: "Pending" },
    ]);
    setInput("");
  }

  function removeTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function setUpdateTodo(todo: Todo) {
    setInput(todo.data);
    setTodoId(todo.id);
  }

  function updateTodo() {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId ? { ...todo, data: input } : todo,
      ),
    );
    setTodoId(0);
  }

  function completeTodo(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, status: "Completed" } : todo,
      ),
    );
  }

  const filterTodos = todos.filter((todo) => todo.status == filter);

  return (
    <>
      Dashboard
      <input
        type="text"
        name="todo"
        id="todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={todoId != 0 ? updateTodo : addTodo}>
        {todoId != 0 ? "Update" : "Add"}
      </button>
      <select
        name="filter"
        id="filter"
        value={filter}
        onChange={(e) => setfilter(e.target.value as Status)}
      >
        <option value="" selected>
          All
        </option>
        <option value="Completed">Pending</option>
        <option value="Pending">Completed</option>
      </select>
      {filterTodos.length > 0
        ? filterTodos.map((todo) => (
            <div key={todo.id}>
              {todo.data}{" "}
              <button onClick={() => setUpdateTodo(todo)}>Update</button>
              <button onClick={() => removeTodo(todo.id)}>Remove</button>
              <button onClick={() => completeTodo(todo.id)}>
                Mark As Complted
              </button>
            </div>
          ))
        : todos.map((todo) => (
            <div key={todo.id}>
              {todo.data}{" "}
              <button onClick={() => setUpdateTodo(todo)}>Update</button>
              <button onClick={() => removeTodo(todo.id)}>Remove</button>
              <button onClick={() => completeTodo(todo.id)}>
                Mark As Complted
              </button>
            </div>
          ))}
    </>
  );
};

export default Dashboard;
