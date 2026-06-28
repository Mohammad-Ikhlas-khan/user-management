import Form from '../components/Form';
import { useLocation } from 'react-router-dom';

function EditUser({normalise,setUsers}){
 const location = useLocation();
 const id = location.state?.id;

  return (
    <div>
        <h1 className='text-3xl font-bold text-white text-center mt-10'>Update User</h1>
        <Form type="edit" id={id} normalise={normalise} setUsers={setUsers}/>  
    </div>
  );
}

export default EditUser