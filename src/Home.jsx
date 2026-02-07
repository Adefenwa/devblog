import { Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
function Homepage() {
  return (
    <>
      <main className="m-20">
        <h1 className="text-7xl font-semibold text-black flex justify-center gap-3 items-center">
          <Newspaper size={50} />
          {/* <Link to="/">DevBlog</Link> */}
          <Link to="/">DevBlog</Link>
        </h1>
        <p className="m-3">Your number one blog for the top developer.</p>
      </main>
    </>
  );
}

export default Homepage;
