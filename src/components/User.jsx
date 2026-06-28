import { FaUserEdit } from "react-icons/fa";
import { TiUserDelete } from "react-icons/ti";
import toast from 'react-hot-toast'
import { useNavigate } from "react-router-dom";


function User({user,setUsers,userIndex}){
    const navigate = useNavigate();

    const handleEdit = (id) => {
        navigate(`/edit`,{state:{id:id}});
        } 

    const deleteUser = async(id) => {
        try{
         const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'DELETE',
            });
        setUsers((us) => us.filter((u) => u.id !== id));
        console.log(res.status);
        toast.success(`User with id ${id} deleted Successfully : ${res.status}`);
        }
        catch(e){
           console.error(e);
           toast.error("Error in deleting user");
        }
   }

   return (
    <div className="flex flex-col justify-center items-center w-full max-w-md gap-4  dark:bg-slate-800 rounded-xl shadow-md p-4">
        <div className="flex flex-col justify-center items-center">
            <div className="flex items-center gap-1 text-gray-400"> 
                <p>ID : </p>
                <p> {user.id} </p>
            </div>
            <div className="flex items-center gap-1 font-semibold text-slate-800 dark:text-white">
                <p >First Name : </p>
                <p>{user.firstName}</p>
            </div>
            <div className="flex items-center gap-1  mt-2 font-semibold text-slate-800 dark:text-white">
                <p >Last Name : </p>
                <p>{user.lastName}</p>
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                <p>Email : </p>
                <p>{user.email}</p>
            </div>
            <div className="flex items-center gap-1 mt-2 text-gray-400 text-sm">
                <p>Department : </p>
                <p>{user.department}</p>
            </div>
        </div>
        <div className="flex gap-10 m-2">
           <button onClick={()=>handleEdit(user.id)}
           className="flex gap-2 justify-center items-center bg-[#2563eb] hover:bg-[#1d4ed8] from-neutral-500 cursor-pointer rounded-md">
                  <p className="text-[#ffffff] ml-2">Edit </p>
                  <FaUserEdit className="mr-2"/>
           </button>
           <button onClick={()=>deleteUser(user.id)}
           className="flex gap-2 justify-center items-center bg-[#eb2525] hover:bg-[#a01a1a] from-neutral-500 cursor-pointer rounded-md">
                
                <p className="text-[#ffffff] ml-2">Delete </p>  
                <TiUserDelete className="mr-2"/>
           </button>
        </div>
    </div>
   )
}

export default User