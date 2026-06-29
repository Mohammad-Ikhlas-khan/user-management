import { useEffect, useState, useRef } from 'react'
import Users from './pages/Users'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import toast from 'react-hot-toast'
import AddUser from './pages/AddUser'
import EditUser from './pages/EditUser'


function App() {
  const [users, setUsers] = useState([]);
  const [query,setQuery] = useState("");
  const [sortBy, setSortBy] = useState("firstName");
  const [currentPage, setCurrentPage] = useState(1);
  const filterRef = useRef(null);
  const [showFilter,setShowFilter] = useState(false);
  const usersPerPage = 5;

  const departments = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Design", "Operations"];
  const getDept = (id) => departments[id % departments.length];

  function normalise(user){
      const names = user.name.split(" ");
      return {
        ...user,
        firstName: names[0] === "Mr." || names[0] === "Mrs." ? names[1] :names[0],
        lastName: user.name?.split(" ").slice(1).join(" "),
        department: user.department ?? getDept(user.id)
      }
    }

  const getUsers = async () => {
    try{
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();
      setUsers(data.map(normalise));
    }
    catch(e){
      console.error(e);
      toast.error("Error in fetching users.");
    }
  }

  useEffect(()=>{
       getUsers();
  },[]);

  useEffect(() => {
      setCurrentPage(1);
    }, [query]);

  useEffect(()=>{
      function handleClickOutside(event){
        if(filterRef.current && !filterRef.current.contains(event.target)){
          setShowFilter(false);
        }
      }

      document.addEventListener("mousedown",handleClickOutside);

      return ()=>{
        document.addEventListener("mousedown",handleClickOutside)
      };
  },[])

  const filteredUsers = users.filter((user) => {
      const search = query.toLowerCase();

      return (
        user.firstName.toLowerCase().includes(search) ||
        user.lastName.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.department.toLowerCase().includes(search)
      );
    });

  const sortedUsers = filteredUsers.sort((a, b) => {

    switch (sortBy) {
      case "firstName":
        return a.firstName.localeCompare(b.firstName);

      case "lastName":
        return a.lastName.localeCompare(b.lastName);

      case "email":
        return a.email.localeCompare(b.email);

      case "department":
        return a.department.localeCompare(b.department);

      default:
        return 0;
    }
  });

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  const currentUsers = sortedUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );


  return (
    <div className="bg-slate-900 w-full min-h-screen">
      <div className='flex justify-between items-center'>
          <input
            type="search"
            placeholder="Search by first name, last name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full md:w-1/2 p-2 m-4 border text-white border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div ref={filterRef} className="relative">
             <button
                onClick={()=>setShowFilter(!showFilter)}
                className='bg-blue-600 text-white px-4 py-2 mr-4 rounded cursor-pointer'>
                   Filter
             </button>

             {showFilter && (
              <div className='absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg p-4 z-10'>
                  <label  className='block mb-2 font-semibold'>Sort By</label>

                  <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setShowFilter(false);
                      }}
                      className="p-2 m-4 border rounded-lg bg-white cursor-pointer"
                    >
                      <option value="firstName">First Name</option>
                      <option value="lastName">Last Name</option>
                      <option value="email">Email</option>
                      <option value="department">Department</option>
                  </select>
              </div>
             )}
          </div>
      </div>
      <Routes>
         <Route path='/' element={<Users users={currentUsers} setUsers={setUsers}
         currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages}
         />}/>
        <Route path='/create' element={<AddUser normalise={normalise} setUsers={setUsers}/>}/>
         <Route path='/edit' element={<EditUser normalise={normalise} setUsers={setUsers}/>}/>
      </Routes>
    </div>
  )
}

export default App
