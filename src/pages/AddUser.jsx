import Form from "../components/Form";

function AddUser({normalise,setUsers}){

  return (
    <div>
        <h1 className='text-3xl font-bold text-white text-center mt-10'>Create User</h1>
        <Form type="create" normalise={normalise} setUsers={setUsers}/>  
    </div>
  );
}

export default AddUser