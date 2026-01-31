import axios from "axios";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    await axios.post("http://localhost:5000/api/subscribe", { email });
    alert("Subscribed successfully");
  };

  return (
    <>
      <input placeholder="Enter email" onChange={e => setEmail(e.target.value)} />
      <button onClick={subscribe}>Subscribe</button>
    </>
  );
};

export default Newsletter;
