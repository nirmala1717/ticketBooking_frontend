import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useParams,useNavigate } from 'react-router-dom'

const BusSeats = ({token}) => {

    const [bus,setBus] = useState(null)
    const [seats,setSeats] = useState([])

    const {busId} = useParams()
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchBusDetails = async()=>{
            try{
                const response = await axios.get(`http://localhost:8000/api/buses/${busId}`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            }catch(error){
                console.log("error in fetching details",error)
            }
        }

        fetchBusDetails()
    },[busId])

const handleBook = async(seatId)=>{

    if(!token){
        alert("Please login for booking")
        navigate("/login")
        return
    }

    try{
        await axios.post(
            "http://localhost:8000/api/bookings/",
            { seat: seatId },
            {
                headers:{
                    Authorization:`Token ${token}`
                }
            }
        )

        alert("Booking Successful")

        setSeats((prevSeats)=>
            prevSeats.map((seat)=>
                seat.id === seatId ? {...seat,is_booked:true} : seat
            )
        )

    }catch(error){
        alert(error.response?.data?.error || "Booking Failed")
    }
}

return (

<div className="min-h-screen bg-gray-100 p-6">

{/* Bus Details */}
{bus && (
<div className="bg-white shadow-lg rounded-xl p-6 mb-6">

<h2 className="text-2xl font-bold text-blue-600 mb-3">
{bus.bus_name}
</h2>

<div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-700">

<p><span className="font-semibold">Bus Number:</span> {bus.number}</p>
<p><span className="font-semibold">From:</span> {bus.origin}</p>
<p><span className="font-semibold">To:</span> {bus.destination}</p>
<p><span className="font-semibold">Start:</span> {bus.start_time}</p>
<p><span className="font-semibold">Reach:</span> {bus.reach_time}</p>

</div>

</div>
)}

{/* Seat Layout */}

<h3 className="text-xl font-semibold mb-4 text-center">
Select Your Seat
</h3>

<div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 justify-items-center">

{seats.map((seat)=>(
<button
key={seat.id}
onClick={()=>handleBook(seat.id)}
disabled={seat.is_booked}
className={`w-12 h-12 rounded-lg font-semibold
${seat.is_booked
? "bg-red-500 text-white cursor-not-allowed"
: "bg-green-500 text-white hover:bg-green-600"}
`}
>

{seat.seat_number}

</button>
))}

</div>

{/* Legend */}

<div className="flex justify-center gap-6 mt-8">

<div className="flex items-center gap-2">
<div className="w-5 h-5 bg-green-500 rounded"></div>
<span>Available</span>
</div>

<div className="flex items-center gap-2">
<div className="w-5 h-5 bg-red-500 rounded"></div>
<span>Booked</span>
</div>

</div>

</div>
)
}

export default BusSeats
