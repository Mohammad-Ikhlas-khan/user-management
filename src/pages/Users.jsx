import User from "../components/User";
import { TiUserAdd } from "react-icons/ti";
import { useNavigate } from "react-router-dom";
import { FcNext,FcPrevious } from "react-icons/fc";

function Users({users,setUsers,currentPage,setCurrentPage,totalPages}){
   console.log(users);
   const navigate = useNavigate();
   const handleAddUser = () =>{
     navigate('/create');
   }
   return (
    <div className="flex flex-col justify-center items-center">
        <button onClick={()=>handleAddUser()}
          className="flex gap-2 justify-center items-center bg-[#2563eb] hover:bg-[#1d4ed8] from-neutral-500 cursor-pointer rounded-md">
          <p className="ml-2 text-[#ffffff]">Add User</p>
          <TiUserAdd className="mr-2"/>
        </button>

        <div className="grid  xs:gridcols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full max-w-6xl p-2 mx-auto my-auto gap-x-5 gap-y-10 min-h-[80vh]">
        {users?.length > 0 && 
           users.map( (user,index) => (
                <User key={user.id} user={user} setUsers={setUsers} userIndex={index}/>
            ))
        }
       </div>
       <div className="flex justify-between items-center text-white gap-4 mt-6">
        <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="cursor-pointer"
        >
            <FcPrevious/>
        </button>

        <span>
            {currentPage} / {totalPages}
        </span>

        <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="cursor-pointer"
        >
            <FcNext/>
        </button>
        </div>
    </div>
   )
}
export default Users;