import {useState,useRef} from "react";
import axios from "axios";
import {ToastContainer,toast} from "react-toastify";
function CreateTask(props){
    const rTask = useRef();
    const [task,setTask] = useState("");
    const hTask = (event)=>{
        setTask(event.target.value);
    }
    const create = (event)=>{
        event.preventDefault();

        let data = {task};
        let url = import.meta.env.VITE_SAVE;
        axios.post(url,data)
        .then(res=>{
            toast.success("Record Created");
            setTask("");
            rTask.current.focus();
            props.onAdd();
        }).catch(err=>{
            toast.error("issue"+err);
        });
    }

    return(
        <>
        <div className="container">
            <h1>Create Task</h1>
            <ToastContainer/>
            <form onSubmit={create}>
                <div className="form-control">
                    <label htmlFor="">Task</label>
                    <input type="text" name="task" id="task" placeholder="Enter Task"
                    onChange={hTask} value={task} ref={rTask}/>
                </div>
                <button type="submit">Create Task</button>
            </form>
        </div>
            
        </>
    )
}export default CreateTask;