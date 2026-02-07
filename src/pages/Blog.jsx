import { Link, useNavigate } from 'react-router-dom';
import blogs from '../Blogs.js';
import { MoveLeft, MoveRight, UserRound, Calendar } from 'lucide-react';

function Blog() {
  const Navigate = useNavigate();
  return (
    <section>
      <button
        className="flex justify-center items-center gap-2 mx-5 my-5 bg-black hover:opacity-75 rounded-md px-5 py-2 text-white font-semibold text-sm transition delay-150 duration-300 ease-in-out hover:translate-y-0.5 hover:scale-110"
        onClick={() => Navigate(-1)}
      >
        <MoveLeft size={14} strokeWidth={1.25} /> Go Back
      </button>

      <h1 className="text-center font-bold text-4xl text-black">Latest Post</h1>

      <div className="blogDetail">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="group bg-white border border-solid border-gray-200 px-6 py-5 rounded-xl text-left w-2/3 min-w-96 mx-auto my-3 hover:border hover:border-solid hover:border-amber-800 cursor-pointer transition delay-150 duration-300 ease-in-out"
          >
            <h2 className="group-hover:text-orange-700 group-hover:font-bold transition delay-150 duration-300 ease-in-out">
              {blog.title}
            </h2>
            <p className="text-sm my-1">{blog.content.substring(0, 200)}...</p>
            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center my-2 text-sm">
                <div className="flex items-center gap-1">
                  <UserRound size={14} strokeWidth={1.25} />
                  {blog.author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} strokeWidth={1.25} />
                  {`${blog.date.month.substring(0, 3)}. ${blog.date.day}, ${
                    blog.date.year
                  }`}
                </div>
              </div>
              <Link
                className="opacity-0 group-hover:opacity-100 flex gap-1 items-center my-2 group-hover:text-sm group-hover:font-semibold group-hover:text-orange-700 transition"
                to={`/blog/${blog.id}`}
              >
                Read more <MoveRight size={14} strokeWidth={1.25} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
