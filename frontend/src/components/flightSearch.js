import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";

const FlightSearch = () => {
  const [flights, setFlights] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateOfJourney, setDateOfJourney] = useState("");
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [depTime, setDepTime] = useState("");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [assignedSeat, setAssignedSeat] = useState("");
  const [ticketGenerated, setTicketGenerated] = useState(false);

  useEffect(()=>{                                  
    fetch("http://localhost:5000/api/flight/getflights")
      .then((response) => response.json())
      .then((data) => setFlights(data))
      .catch((error) => console.error("Error loading flights:", error));
  }, []);

  const handleSearch = () => {
    const query = searchQuery ? searchQuery.toLowerCase() : ""; // Ensure searchQuery is not undefined

    const filtered = flights.filter((flight) => {
      const airline = flight.airline ? flight.airline.toLowerCase() : ""; 
      const destination = flight.destination ? flight.destination.toLowerCase() : ""; 
      const source = flight.source ? flight.source.toLowerCase() : ""; 

      const matchesQuery = airline.includes(query) || destination.includes(query) || source.includes(query);
      const matchesDate =
  !dateOfJourney ||
  (flight.dateOfJourney &&
   flight.dateOfJourney.slice(0, 10) === dateOfJourney);
      const flightTime = flight.depTime ? flight.depTime : "";
      const matchesTime = !depTime || flightTime.startsWith(depTime);

      return matchesQuery && matchesDate && matchesTime;
    });

    setFilteredFlights(filtered);
};


  const handleFlightSelect = (flight) => {
    setSelectedFlight(flight);
    setSelectedCategory("");
    setAssignedSeat("");
    setTicketGenerated(false);
  };

  const generateRandomSeat = (category) => {
    let seatNumber;
    if (category === "Economy") {
      seatNumber = `E-${Math.floor(Math.random() * 50) + 1}`;
    } else if (category === "Business") {
      seatNumber = `B-${Math.floor(Math.random() * 20) + 1}`;
    } else if (category === "First Class") {
      seatNumber = `F-${Math.floor(Math.random() * 10) + 1}`;
    }
    setAssignedSeat(seatNumber);
  };

  const generateTicketPDF = () => {
    if (!selectedFlight || !selectedCategory || !assignedSeat) {
      alert("Please select a seat category before generating the ticket.");
      return;
    }

    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Flight Ticket", 80, 20);

    doc.setFontSize(12);
    doc.text(`Airline: ${selectedFlight.airline}`, 20, 40);
    doc.text(`From: ${selectedFlight.source}`, 20, 50);
    doc.text(`To: ${selectedFlight.destination}`, 20, 60);
    doc.text(`Date: ${selectedFlight.dateOfJourney}`, 20, 70);
    doc.text(`Departure Time: ${selectedFlight.depTime}`, 20, 80);
    doc.text(`Duration: ${selectedFlight.duration}`, 20, 90);
    doc.text(`Stops: ${selectedFlight.totalStops}`, 20, 100);
    doc.text(`Category: ${selectedCategory}`, 20, 110);
    doc.text(`Seat Number: ${assignedSeat}`, 20, 120);
    doc.text(`Price: ₹${selectedFlight.price}`, 20, 130);

    doc.save(`Ticket_${selectedFlight.airline}_${selectedFlight.source}_to_${selectedFlight.destination}.pdf`);

    setTicketGenerated(true);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Search Flights</h2>

      <input
        type="text"
        placeholder="Search by Airline, Source, Destination..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={styles.input}
      />

      <input type="date" value={dateOfJourney} onChange={(e) => setDateOfJourney(e.target.value)} style={styles.input} />
      <input type="time" value={depTime} onChange={(e) => setDepTime(e.target.value)} style={styles.input} />

      <button onClick={handleSearch} style={styles.button}>Search</button>

      <div style={styles.results}>
        {filteredFlights.length > 0 ? (
          filteredFlights.map((flight, index) => (
            <div key={index} style={styles.flightCard}>
              <h3>{flight.airline}</h3>
              <p><strong>Date:</strong> {flight.dateOfJourney}</p>
              <p><strong>Time:</strong> {flight.depTime}</p>
              <p><strong>Route:</strong> {flight.source} → {flight.destination}</p>
              <p><strong>Duration:</strong> {flight.duration}</p>
              <p><strong>Stops:</strong> {flight.totalStops}</p>
              <p><strong>Price:</strong> ₹{flight.price}</p>
              <button onClick={() => handleFlightSelect(flight)} style={styles.button}>Select Flight</button>
            </div>
          ))
        ) : (
          <p>No matching flights found.</p>
        )}
      </div>

      {selectedFlight && (
        <div style={styles.modal}>
          <h2>Select Seat for {selectedFlight.airline}</h2>
          <p><strong>From:</strong> {selectedFlight.source} → <strong>To:</strong> {selectedFlight.destination}</p>
          <p><strong>Date:</strong> {selectedFlight.dateOfJourney}</p>

          <h3>Choose Seat Category:</h3>
          <button onClick={() => { setSelectedCategory("Economy"); generateRandomSeat("Economy"); }} style={styles.seatButton}>Economy</button>
          <button onClick={() => { setSelectedCategory("Business"); generateRandomSeat("Business"); }} style={styles.seatButton}>Business</button>
          <button onClick={() => { setSelectedCategory("First Class"); generateRandomSeat("First Class"); }} style={styles.seatButton}>First Class</button>

          {assignedSeat && <p><strong>Assigned Seat:</strong> {assignedSeat}</p>}

          <button onClick={generateTicketPDF} style={styles.button}>Generate Ticket</button>
          {ticketGenerated && <p style={{ color: "green" }}>Ticket generated successfully! Check your downloads.</p>}

          <button onClick={() => setSelectedFlight(null)} style={styles.closeButton}>Close</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  },
  heading: {
    color: "#007bff",
    fontSize: "24px",
    marginBottom: "20px",
  },
  input: {
    margin: "10px",
    padding: "8px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    margin: "10px",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  results: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  flightCard: {
    border: "1px solid #ccc",
    borderRadius: "5px",
    padding: "15px",
    margin: "10px",
    width: "300px",
    backgroundColor: "white",
  },
  modal: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
  },
  seatButton: {
    margin: "5px",
    padding: "10px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  closeButton: {
    marginTop: "10px",
    padding: "8px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default FlightSearch;
