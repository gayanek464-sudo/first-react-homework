// 1
// import { useState } from 'react';
// import './App.css'

// function App() {
//   const [count, setCount]=useState(20);
//   const incrimentCONUT = ()=>{
//      if(count > 0){
//    setCount(count-1)
//   }
//   };
  
//   return (
//   <>
//     <h1>Level {count}</h1>
//    <button onClick={ incrimentCONUT}>click</button>

//   </>
//   )
// }
// export default App

// 2
// import  { useState, useEffect } from 'react';
//  import './App.css'

// function ThemeSwitcher() {
//   const [theme, setTheme] = useState("light");

//   useEffect(() => {
//     document.body.style.backgroundColor = theme === "light" ? "white" : "black";
//     document.body.style.color = theme === "light" ? "black" : "white";
//   }, );

//   const theTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   return (
//     <div>
//       <h1>Theme is {theme}</h1>
//       <button onClick={theTheme}>
//          {theme === "light" ? "Dark" : "Light"} 
//       </button>
//     </div>
//   );
// }

// export default ThemeSwitcher;


// // 3
// import { useState } from 'react';
// import './App.css'

// function TodoList() {
//   const [todos, setTodos] = useState([]);
//   const [input, setInput] = useState("");

//   const addTodo = () => {
//     if (input!== "") {
//       setTodos([...todos, input]);
//       setInput("");
//     }
//   };

//   const deleteTodo = () => {
   
//   };

//   return (
//     <>
//       <h1>Todo List</h1>
//       <input
//         type="text"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder='enter text'
//       />
//       <button onClick={addTodo}>Add</button>

//       <table border={1}>
//         {todos.map ((todo) => (
//           <tr >
//             {todo}
//             <button onClick={ deleteTodo()}>Delete</button>
//           </tr>
          
//         ))}
//       </table>
//     </>
//   );
// }

// export default TodoList;