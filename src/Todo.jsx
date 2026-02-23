import { Delete, DeleteIcon, Edit,} from "lucide-react";
import { useState } from "react";

function Todo() {

  //const input = useRef()
  const [todo, setTodo] = useState([]);
  const [activity, setactivity] = useState("");
  const [visible, setVisible] = useState(false);
  const [newIndex, setIndex] = useState(null);
  



   if (activity.length >= 29) alert("max characters reached!") ;

 const addTask = ()=>{

  if(!activity) return
  if (activity.length >= 29) {alert("Remove some characters!") //to prevent Overflow
    return}
    else{addTask}
  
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

   if (activity.length >= 29) {alert("Remove some characters!") //to prevent Overflow
    return}
    else{saveTask}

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
    <div className="bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 
      w-90 h-120 mx-auto mt-20 rounded-2xl 
      shadow-2xl border border-white/10 p-4 pt-2 overflow-y-auto">
        <h1 className="text-2xl font-bold text-white text-center mb-3 flex gap-14">
        <span>📝</span> My Todo List
       </h1>
      <div className="flex items-center gap-2">
        <input
        //ref = {input}
        value = {activity}
        onKeyDown={add}
        onChange={(e)=> setactivity(e.target.value)}

         className="bg-white border border-gray-500 w-full text-center rounded p-1.5  focus:outline-none focus:ring-2 focus:ring-white" type="text" placeholder="Add Task.."/>
        
        {visible ? ( 
        <button
        onClick={saveTask}
        className="bg-green-600 text-white p-1.5 px-2.5 rounded active:scale-90 hover:bg-gray-900 cursor-pointer">Save</button>
        ):

       (<button
        onClick={addTask}
        className="bg-black text-white p-1.5 px-2.5 rounded active:scale-90 hover:bg-gray-900 cursor-pointer">Add</button>)}
      </div>
      
      {todo.length === 0 && (
        <p className="text-center text-gray-400 text-sm mt-10">No tasks yet... ✨</ p>
      )}

      {todo.map((task, i)=> {
        return (
          <div className=" font-semibold bg-linear-to-r from-pink-600 to-gray-800 shadow-sm border border-gray-100 rounded mt-1.5 p-2 flex items-center justify-between"
           key={i}
           > 
           <div>
            {''}
            {/* <input type="checkbox" className="mr-1 size-3"/> */}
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

//   const [todo, setTodo] = useState([])
//   const [activity, setactivity] = useState('');
//   const [visible, setVisible] = useState(false);
//   const [index, setIndex ] = useState(null)


//   function addTask () {
//     if(!activity) return
//     const updatedTodo = [...todo, activity];
//     setTodo(updatedTodo)
//     // console.log(updatedTodo)
//     setactivity('')
//   }

//   function editTask(i) {
//     setVisible(true);
//     // console.log(todo[i]);
    
//     setactivity(todo[i]);
//     setIndex(i)
//   }

//   const saveTask = ()=>{
//     const saveTasks = [...todo]
//     saveTasks[index] = activity;
//     setTodo(saveTasks);
//     setVisible(false);
//     setactivity('')
//   }

//   function delTodo (index) {
//   const newTask =   todo.filter((ele, i) => i!== index  );
//   setTodo(newTask);
//   }

//   return(
//     <div className="bg-gray-300 h-85 w-80 m-5 rounded overflow-y-scroll p-2">
//       <div className="flex gap-2 mb-3">
//         <input
//         value={activity}
//         onChange={(e)=> setactivity(e.target.value)}
//         className="border rounded text-center w-full p-1.5"
//          type="text" placeholder="Enter task..."/>
         
//          {
//           visible?
//           (<button
//          onClick={saveTask}
//          className="rounded bg-green-600 border px-2 cursor-pointer"
//          >Save</button>)
//          :
//          (<button
//          onClick={addTask}
//          className="rounded border px-2 cursor-pointer"
//          >ADD</button>)
//          }
//       </div>

//       {todo.map((task, i)=> {
//         return ( 
//           <div
//           className="flex justify-between items-center"
//            > <div className="flex items-center gap-2 "><input
//             type="checkbox" /> {task}</div>

//           <div className="flex gap-2 mb-1">
//             <button 
//             onClick={()=> editTask(i)}
//             className="text-green-600 border rounded px-1 cursor-pointer"
//             >Edi</button>

//            {
//             visible ? 
//             ( <button 
           
//             className="text-gray-500 cursor-pointer"
//             >Del</button>) 
//             :
//             ( <button 
//             onClick={()=> delTodo(i)}
//             className="text-red-600 cursor-pointer"
//             >Del</button>)
//            }
//           </div>
//           </div>
//         )
//       })}

//     </div>
//   )
// }

// export default Todo;