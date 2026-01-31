import "../styles/admin.css";

const Admin = () => {
  return (
    <div className="admin">
      <aside className="sidebar">
        <h2>Admin Panel</h2>
        <p>Add Projects</p>
        <p>Add Clients</p>
        <p>View Contacts</p>
        <p>Subscribers</p>
        <a href="/">Logout</a>
      </aside>

      <main className="content">
        <h1>Welcome Admin</h1>
        <p>Select an option from sidebar</p>
      </main>
    </div>
  );
};

export default Admin;
