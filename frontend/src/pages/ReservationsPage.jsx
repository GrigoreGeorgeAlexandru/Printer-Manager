import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { getPrinters } from "../services/printerService";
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
  const [printerId, setPrinterId] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [printers, setPrinters] = useState([]);
  const isAdmin = keycloak.hasRealmRole("admin");

  const fetchReservations = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:8005/reservations/",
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

const fetchPrinters = async () => {
  try {
    const data = await getPrinters();

    setPrinters(data);

  } catch (err) {
    console.error(err);
    toast.error("Failed to load printers");
  }
};

  useEffect(() => {
    if (token) {
  fetchReservations();
  fetchPrinters();
}
  }, [token]);

const handleCreate = async () => {
  if (
    !printerId ||
    !companyId ||
    !startDate ||
    !endDate
  ) {
    toast.error("Please fill all fields");
    return;
  }

  if (startDate > endDate) {
    toast.error("Start date must be before end date");
    return;
  }

  const data = {
    printer_id: Number(printerId),
    company_id: Number(companyId),
    start_date: startDate,
    end_date: endDate,
  };

  try {
    await createReservation(data);

    toast.success("Reservation created");

    fetchReservations();

    // reset form
    setPrinterId("");
    setCompanyId("");
    setStartDate("");
    setEndDate("");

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

      <div className="bg-white shadow rounded p-4 mb-6 space-y-4">

  <h2 className="text-lg font-semibold">
    Create Reservation
  </h2>

  {/* Printer ID */}
  <div>
    <label className="block mb-1 font-medium">
      Printer ID
    </label>

    <select
  value={printerId}
  onChange={(e) =>
    setPrinterId(e.target.value)
  }
  className="border p-2 rounded w-full"
>
  <option value="">
    Select Printer
  </option>

  {printers.map((printer) => (
    <option
      key={printer.id}
      value={printer.id}
    >
       {printer.name} ({printer.type})
    </option>
  ))}
</select>
  </div>

  {/* Company ID */}
  <div>
    <label className="block mb-1 font-medium">
      Company ID
    </label>

    <input
      type="number"
      value={companyId}
      onChange={(e) =>
        setCompanyId(e.target.value)
      }
      className="border p-2 rounded w-full"
      placeholder="Enter company ID"
    />
  </div>

  {/* Start Date */}
  <div>
    <label className="block mb-1 font-medium">
      Start Date
    </label>

    <input
      type="date"
      value={startDate}
      onChange={(e) =>
        setStartDate(e.target.value)
      }
      className="border p-2 rounded w-full"
    />
  </div>

  {/* End Date */}
  <div>
    <label className="block mb-1 font-medium">
      End Date
    </label>

    <input
      type="date"
      value={endDate}
      onChange={(e) =>
        setEndDate(e.target.value)
      }
      className="border p-2 rounded w-full"
    />
  </div>

  <button
    onClick={handleCreate}
    className="bg-green-600 text-white px-4 py-2 rounded"
  >
    Create Reservation
  </button>
</div>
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