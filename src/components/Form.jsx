import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
function Form({type,id,normalise,setUsers}) {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
      firstName:'',
      lastName:'',
      email:'',
      department:''
    });

  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if(type === "create"){
          const response =  await fetch('https://jsonplaceholder.typicode.com/users', {
                  method: 'POST',
                  body: JSON.stringify({
                      name: `${formData.firstName} ${formData.lastName}`, 
                      email: formData.email 
                  }),
                  headers: {
                      'Content-type': 'application/json; charset=UTF-8',
                  },
                });
          const res = await response.json();
          const newUser = { ...normalise(res), id: Date.now(),local:true, department: formData.department, firstName: formData.firstName, lastName: formData.lastName, email: formData.email };
          setUsers((u) => [newUser, ...u]);
        }
        else{
              await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
              method: 'PUT',
              body: JSON.stringify({
                  name: `${formData.firstName} ${formData.lastName}`, 
                  email: formData.email 
              }),
              headers: {
                  'Content-type': 'application/json; charset=UTF-8',
              },
              });
        }
        toast.success(`User ${type === "create" ? "created" : "updated"} successfully!`);
          setFormData({
              firstName:'',
              lastName:'',
              email:'',
              department:''
          });
          navigate('/');
      } catch (error) {
        console.error('Error creating job post:', error);
        toast.error('Failed to create job post. Please try again.');
      }
  };
  return (
    <div className='w-full max-w-md mx-auto mt-10 p-5 rounded-lg shadow-md bg-gray-900'>
            <form className='flex flex-col' onSubmit={handleSubmit}>      
                <label htmlFor='firstName' className='block text-white mb-2'>First Name:</label>
                <input 
                  type="test"
                  required
                  placeholder='First Name'
                  id='firstName'
                  name='firstName'
                  value={formData.firstName}
                  onChange={(e)=>setFormData({...formData,firstName:e.target.value})}
                  className='w-full mb-4 p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                <label htmlFor='lastName' className='block text-white mb-2'>Last Name:</label>
                <input 
                  type="text"
                  required
                  placeholder='Last Name'
                  id='lastName'
                  name='lastName'
                  value={formData.lastName}
                  onChange={(e)=>setFormData({...formData,lastName:e.target.value})}
                  className='w-full mb-4 p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                />

                <label htmlFor='email' className='block text-white mb-2'>Email:</label>
                <input 
                  type="email"
                  placeholder='Email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={(e)=>setFormData({...formData,email:e.target.value})}
                  className='w-full mb-4 p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                />

                <label htmlFor='department' className='block text-white mb-2'>Department :</label>
                <input 
                  type="text"
                  required
                  placeholder='Department'
                  id='department'
                  name='department'
                  value={formData.department}
                  onChange={(e)=>setFormData({...formData,department:e.target.value})}
                  className='w-full mb-4 p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                />
                

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                  {type === "create" ? "Add User" : "Update User"}
                </button>
            </form>
        </div>
  )
}

export default Form