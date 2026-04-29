import { Outlet, Link } from "react-router-dom";


const Location = () => {
  return (
    <div>
      <header>
        
        
        <nav>
          <Link to="/">Home</Link>
          
        </nav>
        <div>
         
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <h1>Footer</h1>
      </footer>
    </div>
  );
};

export default Location;