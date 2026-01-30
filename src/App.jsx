import { useState, useEffect } from "react";

function App() {
  const [todo, setTodo] = useState({
    title: "",
    id: null,
    isCompleted: false,
  });
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [selectedTodos, setSelectedTodos] = useState();

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


const handleselectedTodos = (e) => {
  if(e.target.checked){
    setSelectedTodos(todos.filter((todo) => todo.isCompleted))
  } else{
    setSelectedTodos(null);
  }

}

  const handleOnchange = (e) => {
    setTodo({ ...todo, title: e.target.value });
  };
  const handleAddbtn = () => {
    if (todo.title != "")
      if (todo.id !== null) {
        setTodos(
          todos.map((t) => (t.id === todo.id ? { ...t, title: todo.title } : t))
        );
      } else {
        setTodos([...todos, { ...todo, id: Math.random() }]);
      }
    setTodo({ title: "", id: null, isCompleted: false });
  };

  const handleDeletebtn = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEditbtn = (t) => {
    setTodo(t);
  };

  return (
    <>
      <div className="my-14 bg-purple-500 mx-20 rounded-2xl h-150 text-white ">
        <h1 className="text-center text-4xl">TODO LIST</h1>
        <div className="bg-purple-400 my-5 mx-5 h-120">
          <input
            onChange={handleOnchange}
            value={todo.title}
            className="m-8 border-2 border-white rounded bg-white text-black"
            type="text"
            placeholder="write your todo here..."
          />
          <button
            onClick={handleAddbtn}
            className="bg-green-500 rounded px-3 py-1.5 font-bold"
          >
            Add
          </button>
          <div className="px-4">
            <input className="w-4 h-4"  onChange={handleselectedTodos} type="checkbox" />
            <span className="font-bold mx-2">show completed</span>
          </div>
            

          <div className=" rounded m-5 p-3">
            {(selectedTodos ? selectedTodos : todos).map((t) => (
              <div
                key={t.id}
                className="bg-purple-300 flex items-center justify-between m-5 p-3"
              >
                <input
                  type="checkbox"
                  checked={t.isCompleted}
                  onChange={() => {
                    setTodos(
                      todos.map((todo) =>
                        todo.id === t.id
                          ? { ...todo, isCompleted: !todo.isCompleted }
                          : todo
                      )
                    );
                  }}
                />
                <span
                  className={`flex-1 mx-5 text-left text-gray-900 ${
                    t.isCompleted ? "line-through" : ""
                  }`}
                >
                  {t.title}
                </span>
                <div>
                  <button
                    onClick={() => handleEditbtn(t)}
                    className="bg-yellow-400 rounded px-2 mx-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeletebtn(t.id)}
                    className="bg-red-500 rounded px-2 mx-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default App;
