import { useMemo, useState } from "react";

export default function DataTable({ data = [] }) {
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("id");
  const [sortAsc, setSortAsc] = useState(true);

 
  const filtered = useMemo(() => {
    return data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

 
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortAsc ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filtered, sortKey, sortAsc]);


  const totalPages = Math.ceil(sorted.length / pageSize);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page]);

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="w-full">

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search reservations..."
        className="border p-2 mb-4 w-full rounded"
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              {["id", "printer_id", "company_id", "start_date", "end_date"].map(
                (key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="p-2 border cursor-pointer text-left"
                  >
                    {key} {sortKey === key ? (sortAsc ? "▲" : "▼") : ""}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {paginated.map((row) => (
              <tr key={row.id} className="border-t">
                <td className="p-2">{row.id}</td>
                <td className="p-2">{row.printer_id}</td>
                <td className="p-2">{row.company_id}</td>
                <td className="p-2">{row.start_date}</td>
                <td className="p-2">{row.end_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex gap-2 mt-4 items-center">
        <button
          className="px-3 py-1 border rounded"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          Prev
        </button>

        <span>
          Page {page} / {totalPages || 1}
        </span>

        <button
          className="px-3 py-1 border rounded"
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
}