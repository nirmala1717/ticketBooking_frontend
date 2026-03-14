import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const BusList = () => {

  const [buses,setBuses] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    const fetchBuses = async()=>{
      try{
        const response = await axios.get("http://localhost:8000/api/buses/")
        setBuses(response.data)
      }catch(error){
        console.log("error in fetching buses",error)
      }
    }
    fetchBuses()
  },[])

  const handleViewSeats=(id)=>{
    navigate(`/bus/${id}`)
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        🚌 Available Buses
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {buses.map((item)=>(
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg p-6 transform transition duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl"
          >

            <h2 className="text-2xl font-bold text-blue-600 mb-4 flex items-center gap-2">
              🚌 {item.bus_name}
            </h2>

            <div className="space-y-2 text-gray-700">

              <p>
                <span className="font-semibold">Bus Number:</span> {item.bus_number}
              </p>

              <p>
                <span className="font-semibold">From:</span> {item.origin}
              </p>

              <p>
                <span className="font-semibold">To:</span> {item.destination}
              </p>

              <p>
                <span className="font-semibold">Start Time:</span> {item.start_time}
              </p>

              <p>
                <span className="font-semibold">Reach Time:</span> {item.reach_time}
              </p>

            </div>

            <button
              onClick={()=>handleViewSeats(item.id)}
              className="mt-5 w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition duration-300"
            >
              View Seats
            </button>

          </div>
        ))}

      </div>

    </div>
  )
}

export default BusList
