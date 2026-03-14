import React, { useState } from "react";
import axios from "axios";

const RegisterForm = () => {

  const [form,setForm] = useState({
    username:"",
    email:"",
    password:""
  });

  const [message,setMessage] = useState("");

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try{

      await axios.post("http://127.0.0.1:8000/api/register/",form)

      setMessage("Registration Successful")

    }catch(error){

      setMessage(
        error.response?.data?.username?.[0] ||
        error.response?.data?.email?.[0] ||
        error.message ||
        "Registration Failed"
      )

    }
  }

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

<h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
Register
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<div>
<label className="block font-medium mb-1">Username</label>

<input
type="text"
name="username"
value={form.username}
onChange={handleChange}
className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
placeholder="Enter username"
/>
</div>

<div>
<label className="block font-medium mb-1">Email</label>

<input
type="email"
name="email"
value={form.email}
onChange={handleChange}
className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
placeholder="Enter email"
/>
</div>

<div>
<label className="block font-medium mb-1">Password</label>

<input
type="password"
name="password"
value={form.password}
onChange={handleChange}
className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
placeholder="Enter password"
/>
</div>

<button
type="submit"
className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
>
Register
</button>

</form>

{message && (
<p className="text-center mt-4 text-red-500">
{message}
</p>
)}

</div>
</div>

)
}

export default RegisterForm
