import { useState } from "react";

export default function useForm(oldInfo,setNewInfo,subjectArr){
    const [data, setData] = useState({});
    
    const oldInfoObj={}
    subjectArr.forEach(sub=>{
        const value = oldInfo[sub]
        const key = sub
        oldInfoObj[key]=value;
    })

    const handleChange=(e)=>{
        setData(prev=>({...prev,[e.target.name]:e.target.value}));
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        setNewInfo(prev=>({...prev,...data}));
    };

    const handleEdit=()=>{
        setData(oldInfoObj)
    };

    return {data,handleChange,handleSubmit,handleEdit};
};