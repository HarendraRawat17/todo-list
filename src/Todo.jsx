import { Delete, DeleteIcon, Edit,} from "lucide-react";
import { useState } from "react";

function Todo() {

  //const input = useRef()
  const [todo, setTodo] = useState([]);
  const [activity, setactivity] = useState("");
  const [visible, setVisible] = useState(false);
  const [newIndex, setIndex] = useState(null);
  

 const addTask = ()=>{

  if(!activity) return
 // let newTask = input.current.value;
  const updatedTodo = [...todo,activity /*newTask*/];
  setTodo(updatedTodo);
  setactivity("")

 // input.current.value = "";
 }
 //console.log(activity);

 //console.log(todo);


 // Deletion of Task
 const removeTask = (index)=> {
  const updatedTodo = todo.filter((ele, i)=> i!=index);
  setTodo(updatedTodo);
 }


 // edit Task
 const editTodo = (i)=> {
  setVisible(true);
  setactivity(todo[i]);
 // console.log(todo[i])
  setIndex(i)
 }



 // Save Edited Task
 const saveTask = ()=> {
  const editedTask = [...todo];
  if(!activity) return
  editedTask[newIndex] = activity;
  setTodo(editedTask);
  setVisible(false);
  setactivity('')

  // const updated = todo.map((task, i) => 
  // i=== index? activity: task);
  // setTodo(updated);
  // setVisible(false);
  // setactivity("");
  // setIndex(null);
 }

 function add() {
  if(event.key === "Enter") addTask()}
  


  

  return (
    <div className="bg-purple-800 border border-gray-200 w-80  m-4 rounded-xl p-3">
      <div className="flex items-center gap-2">
        <input
        //ref = {input}
        value = {activity}
        onKeyDown={add}
        onChange={(e)=> setactivity(e.target.value)}

         className="bg-white border border-gray-500 w-full text-center rounded p-1.5" type="text" placeholder="Enter Task..."/>
        
        {visible ? ( 
        <button
        onClick={saveTask}
        className="bg-green-600 text-white p-1.5 px-2.5 rounded active:scale-90 hover:bg-gray-900 cursor-pointer">Save</button>
        ):

       (<button
        onClick={addTask}
        className="bg-black text-white p-1.5 px-2.5 rounded active:scale-90 hover:bg-gray-900 cursor-pointer">Add</button>)}
      </div>

      {todo.map((task, i)=> {
        return (
          <div className=" font-semibold bg-linear-to-r from-pink-600 to-gray-800 shadow-sm border border-gray-100 rounded mt-1.5 p-2 flex justify-between"
           key={i}
           > 
           <div>
            {''}
           {i +1}.{task} 
           </div>
        
          <div className="flex gap-1.5 transition-all">
            {''}
            <Edit 
            className="text-green-500 hover:text-green-600 cursor-pointer" 
            onClick={()=> editTodo(i)}/>
            
            {visible ? (
              <Delete
            className="text-red-400 hover:text-gray-600 cursor-pointer"
            />
            ):
            (
              <Delete
            className="text-red-500 hover:text-red-600 cursor-pointer"
            onClick={()=> removeTask(i)}/>
            )}
           </div>
          </div>
        )
      })}
    </div>
  )
}

export default Todo;



// function Todo() {
//   //const values = useRef();
//   const [todo , setTodo] = useState([]);
//   const [visible, setVisible] = useState("");
//   const [activity, setactivity] = useState(false);
//   const [index, setEditIndex] = useState(null);



//   const addTask = ()=>{
//     if(!visible) return ;
//   //  let newTask = values.current.value;
//     // console.log(newTask)
//     const updatedTodo = [...todo, visible];
//     setTodo(updatedTodo)
//     // console.log(todo)
//     setVisible('')
//   }



//   const removeTask = (index)=> {
//     const newtask = todo.filter((ele, i)=> i!= index);
//     setTodo(newtask);
//   }



//   const editTask = (i)=>{
//     setactivity(true);
//     setVisible(todo[i])
//     console.log(todo[i]);
//      setEditIndex(i);
//   }



//   const saveTask= ()=> {
//     const editTasks = [...todo];
//     editTasks[index] = visible;
//     setTodo(editTasks);
//     setactivity(false);
//     setVisible("")
//   }


// //   const saveTask = () => {
// //   // Use map to create a new array with the updated task
// //   const updatedTodo = todo.map((task, i) => 
// //     i === editIndex ? visible : task
// //   );

// //   setTodo(updatedTodo);
// //   setactivity(false); // Switch back to 'Add' mode
// //   setVisible("");     // Clear the input
// //   setEditIndex(null); // Reset the index
// // };




 
//   return (
//     <div className="bg-red-300 m-5 rounded-xl w-80 p-2">
//       <div className="flex gap-1.5">
//         <input
//         //ref = {values}
//         value = {visible}
//         onChange={(e)=> setVisible(e.target.value)}
//         className="w-full bg-gray-400 text-center rounded p-1.5"
//          type="text" placeholder="enter Task..."/>
        
//         {activity? (
//           <button 
//         onClick={saveTask}
//         className="bg-green-700 rounded text-white px-2 py-1"
//         >Save</button>
//         ): (
//           <button 
//         onClick={addTask}
//         className="bg-pink-700 rounded text-white px-2 py-1"
//         >ADD</button>
//         )
//         }
        
//       </div>

//       {todo.map((task, i)=> {
//         return (
//           <div
//           className="flex justify-between mt-2"
//            key={i}>
//             {i + 1}. {task}
//             <div className="flex">
//               <Edit 
//               onClick={()=> editTask(i)}/>
//               <DeleteIcon 
//               onClick={()=> removeTask(i)}/>
//             </div>
//           </div>
//         )
//       })}
      
//     </div>
//   )
// }

// export default Todo;