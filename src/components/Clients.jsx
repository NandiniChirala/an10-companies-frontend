import React, { useEffect, useState } from "react";
import axios from "axios";

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/clients")
      .then(res => setClients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <section>
      <h2>Happy Clients</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {clients.map((client) => (
          <div key={client._id} style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
            <img
              src={client.image}
              alt={client.name}
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            />
            <p>{client.description}</p>
            <h4>{client.name}</h4>
            <small>{client.designation}</small>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
