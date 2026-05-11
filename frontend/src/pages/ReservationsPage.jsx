import { useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";

import keycloak from "../auth/keycloak";
import { useReservations } from "../context/ReservationContext";
import { useAuth } from "../context/AuthContext";
import DataTable from "../components/DataTable";
import {
  createReservation,
  deleteReservation,
} from "../services/reservationService";

export default function ReservationsPage() {
  const { reservations, setReservations, setLoading, loading } =
    useReservations();

  const { token } = useAuth();

  const isAdmin = keycloak.hasRealmRole("admin");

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
      toast.success("Reservations loaded");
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
    const data = {
      printer_id: 1,
      company_id: 1,
      start_date: "2026-01-01",
      end_date: "2026-01-02",
    };

    try {
      await createReservation(data);
      toast.success("Reservation created");
      fetchReservations();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create reservation");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReservation(id);
      toast.success("Reservation deleted");
      fetchReservations();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete reservation");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reservations</h1>

      <button
        onClick={handleCreate}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Create Reservation
      </button>
      <DataTable data={reservations} />
      {loading && <p>Loading...</p>}

      <div className="space-y-3">
        {reservations.map((r) => (
          <div
            key={r.id}
            className="border p-4 rounded flex justify-between"
          >
            <div>
              <p><strong>ID:</strong> {r.id}</p>
              <p>Printer: {r.printer_id}</p>
              <p>Company: {r.company_id}</p>
              <p>
                {r.start_date} → {r.end_date}
              </p>
            </div>
            
            {isAdmin && (
              <button
                onClick={() => handleDelete(r.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}