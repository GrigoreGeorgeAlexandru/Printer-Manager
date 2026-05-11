import { useEffect } from "react";
import toast from "react-hot-toast";

import keycloak from "./auth/keycloak";
import axios from "axios";

import { useReservations } from "./context/ReservationContext";
import { useAuth } from "./context/AuthContext";

import DataTable from "./components/DataTable";

import {
  createReservation,
  deleteReservation,
} from "./services/reservationService";

function App() {
  const isAdmin = keycloak.hasRealmRole("admin");

  const { reservations, setReservations, setLoading } = useReservations();
  const { token } = useAuth();

  const fetchReservations = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:8000/reservations/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReservations(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchReservations();
  }, [token]);

  const handleCreate = async () => {
    try {
      await createReservation({
        printer_id: 1,
        company_id: 1,
        start_date: "2026-01-01",
        end_date: "2026-01-02",
      });

      toast.success("Created");
      fetchReservations();
    } catch (err) {
      toast.error("Create failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReservation(id);
      toast.success("Deleted");
      fetchReservations();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-8">

      <button onClick={() => keycloak.login()} className="mr-2 bg-blue-500 text-white px-3 py-1 rounded">
        Login
      </button>

      <button onClick={() => keycloak.logout()} className="bg-gray-700 text-white px-3 py-1 rounded">
        Logout
      </button>

      <h1 className="text-2xl font-bold my-4">
        Reservations
      </h1>

      <button
        onClick={handleCreate}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Create Reservation
      </button>

      
      <DataTable data={reservations} />

      {/* Optional admin actions */}
      <div className="mt-6">
        {isAdmin &&
          reservations.map((r) => (
            <button
              key={r.id}
              onClick={() => handleDelete(r.id)}
              className="block mt-2 bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete {r.id}
            </button>
          ))}
      </div>

    </div>
  );
}

export default App;