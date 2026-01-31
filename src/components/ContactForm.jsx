import axios from "axios";
import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    city: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/contact", form);
    alert("Contact submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Full Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
      <input placeholder="Mobile" onChange={e => setForm({...form, mobile: e.target.value})}/>
      <input placeholder="City" onChange={e => setForm({...form, city: e.target.value})}/>
      <button type="submit">Submit</button>
    </form>
  );
};

export default ContactForm;
