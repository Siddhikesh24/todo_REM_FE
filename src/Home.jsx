import CreateTask from "./CreateTask";
import ReadDelete from "./ReadDelete";
import axios from "axios"
import {ToastContainer,toast} from "react-toastify"
import { useState,useRef, useEffect } from "react"; 
function Home(){
    const [info,setInfo] = useState([]);

    const show = ()=>{
        let url = import.meta.env.VITE_VIEW
        axios.get(url)
        .then(res=>{
            setInfo(Array.isArray(res.data) ? res.data : []);
        }).catch(err=>{
            setInfo([]);
            toast.error("issue"+err);
        });
    }
    useEffect(() => {
        show();
    },[])

    return(
        <>
            <h1>Home</h1>
            <CreateTask onAdd={show}/>
            <ReadDelete info={info} onDelete={show}/>
        </>
    )
}export default Home;