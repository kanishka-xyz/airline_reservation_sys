import React, { useState, useEffect } from "react";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2

const AdminDashboard = () => {
  const [flights, setFlights] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    source: "",
    destination: "",
    dateOfJourney: "",
    depTime: "",
  });

  // Fetch flights from backend
  const fetchFlights = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/flight/getflights");
      const data = await response.json();
      setFlights(data);
    } catch (error) {
      console.error("Error fetching flights:", error);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add a new flight with SweetAlert2 popup
  const addFlight = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/flight/postflights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response) {
        setSuccess("Flight added successfully");
        fetchFlights(); // Refresh flight list
        setShowAddForm(false);
        setFormData({ name: "", source: "", destination: "", dateOfJourney: "", depTime: "" });

        // ✅ Show SweetAlert popup
        Swal.fire({
          icon: "success",
          title: "Flight Added",
          text: "The flight has been added successfully!",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("Error adding flight:", error);
      Swal.fire({
        icon: "error",
        title: "Failed to Add Flight",
        text: "Something went wrong. Try again!",
      });
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">Admin Dashboard</h1>

        <div className="flex justify-between mb-4">
          <button
            onClick={fetchFlights}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            View Flights
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Add Flight
          </button>
        </div>

        {/* Add Flight Form */}
        {showAddForm && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">Add New Flight</h2>
            <form onSubmit={addFlight} className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Flight Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <input
                type="text"
                name="source"
                placeholder="Source"
                value={formData.source}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <input
                type="text"
                name="destination"
                placeholder="Destination"
                value={formData.destination}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <input
                type="date"
                name="dateOfJourney"
                value={formData.dateOfJourney}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <input
                type="time"
                name="depTime"
                value={formData.depTime}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                >
                  Submit
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Success Message */}
        {success && <p className="text-green-500 text-center mt-3">{success}</p>}

        <h2 className="text-xl font-semibold mt-6 text-gray-700">Flight List</h2>
        <ul className="mt-3">
          {flights.length > 0 ? (
            flights.map((flight) => (
              <li key={flight._id} className="bg-white p-3 rounded-lg shadow-md mb-2 border">
                <span className="font-bold">{flight.airline}</span> - {flight.source} to {flight.destination} at{" "}
                {flight.depTime}
              </li>
            ))
          ) : (
            <p className="text-gray-500">No flights available.</p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
