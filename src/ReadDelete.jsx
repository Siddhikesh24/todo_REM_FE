import axios from "axios"
import {ToastContainer,toast} from "react-toastify"
function ReadDelete(props){
    const tasks = Array.isArray(props.info) ? props.info : [];

    const del = (_id)=>{
        if(window.confirm("r u sure?")){
            let url = import.meta.env.VITE_DELETE;
            let d = {data:{_id}}
            axios.delete(url,d)
            .then(res=>{
            toast.success("Record Deleted");
            props.onDelete();
        }).catch(err=>{
            toast.error("issue"+err);
        });
        }
    }

    return(
        <>
            <div className="container">
                <h1>View Task</h1>
                <table>
                    <thead>
                        <tr>
                            <th>Task</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tasks.map((e)=>(
                                <>
                                <tr key={e._id}>
                                    <td>{e.task}</td>
                                    <td><button onClick={()=>{del(e._id)}}>Delete</button></td>
                                </tr>
                                </>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}export default ReadDelete;