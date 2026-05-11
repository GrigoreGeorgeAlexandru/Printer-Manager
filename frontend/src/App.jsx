import { useEffect, useState } from "react"
import toast from "react-hot-toast"

import {
  getReservations,
  createReservation,
  deleteReservation,
} from "./services/reservationService"
import keycloak from "./auth/keycloak"


function App() {
  
  const isAdmin = keycloak.hasRealmRole("admin")

  const [reservations, setReservations] = useState([])

  const fetchReservations = async () => {
    try {
      const data = await getReservations()

      setReservations(data)

      toast.success("Reservations loaded")
    } catch (err) {
      console.error(err)

      toast.error("Failed to load reservations")
    }
  }

  useEffect(() => {
    fetchReservations()
  }, [])

  const handleCreate = async () => {
    const data = {
      printer_id: 1,
      company_id: 1,
      start_date: "2026-01-01",
      end_date: "2026-01-02",
    }

    try {
      await createReservation(data)

      toast.success("Reservation created")

      fetchReservations()
    } catch (err) {
      console.error(err)

      toast.error("Failed to create reservation")
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteReservation(id)

      toast.success("Reservation deleted")

      fetchReservations()
    } catch (err) {
      console.error(err)

      toast.error("Failed to delete reservation")
    }
  }

  return (
    <div className="p-8">
      
      <button onClick={() => keycloak.login()}className="bg-blue-500 text-white px-4 py-2 rounded mb-6">
  Login
</button>

<button onClick={() => keycloak.logout()}className="bg-blue-500 text-white px-4 py-2 rounded mb-6">
  Logout
</button>
      
      <h1 className="text-3xl font-bold mb-6">
        Printer Reservations
      </h1>

      <button
        onClick={handleCreate}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-6"
      >
        Create Reservation
      </button>

      {reservations.map((reservation) => (
        <div
          key={reservation.id}
          className="border p-4 mb-4 rounded"
        >
          <p>ID: {reservation.id}</p>
  {isAdmin && (
          <button
            onClick={() => handleDelete(reservation.id)}
            className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          >
            Delete
          </button> )}
        </div>
      ))}
    </div>
  )
}

export default App