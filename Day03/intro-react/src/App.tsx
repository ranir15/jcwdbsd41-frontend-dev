import { Link } from "react-router";

function HomePage() {
  return(
    <>
      <h1 style={{backgroundColor: "salmon", color: "#ffff"}}>Home Page</h1>
      <h2>Register:</h2> <Link to="/register">Click</Link>
      <h2>Login:</h2> <Link to="/login">Click</Link>
    </>
  )
};

export default HomePage;
// Wajib tulis^ if u want code to appear