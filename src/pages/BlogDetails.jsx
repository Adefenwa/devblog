import { useParams, useNavigate } from 'react-router-dom';
import blogs from '../Blogs';
import { MoveLeft, House, UserRound, Calendar } from 'lucide-react';

function BlogDetails() {
  const Navigate = useNavigate();
  const { id } = useParams();

  const blog = blogs.find((ab) => ab.id === id);

  if (!blog) return <h2>Article Not Found</h2>;
  return (
    <>
      <div className="flex items-center">
        <button
          className="flex justify-center items-center gap-2 mx-5 my-5 bg-black hover:opacity-75 rounded-md px-5 py-2 text-white font-semibold text-sm transition delay-150 duration-300 ease-in-out hover:translate-y-0.5 hover:scale-110"
          onClick={() => Navigate(-1)}
        >
          <MoveLeft size={14} strokeWidth={1.25} /> Go Back
        </button>
        <button
          className="flex justify-center items-center gap-2 mx-5 my-5 bg-black hover:opacity-75 rounded-md px-5 py-2 text-white font-semibold text-sm transition delay-150 duration-300 ease-in-out hover:translate-y-0.5 hover:scale-110"
          onClick={() => Navigate('/')}
        >
          <House size={14} strokeWidth={1.25} /> Home
        </button>
      </div>
      <article className="text-left w-6/7 ml-5">
        <header>
          <h1 className="font-bold text-4xl text-black my-3">{blog.title}</h1>
          <div className="flex gap-2 items-center my-2 text-sm">
            <UserRound size={14} strokeWidth={1.25} />
            {blog.author}
            <div className="flex items-center gap-1">
              <Calendar size={16} strokeWidth={1.25} />
              {`${blog.date.month.substring(0, 3)}. ${blog.date.day}, ${
                blog.date.year
              }`}
            </div>
          </div>
        </header>
        <div className="my-3">{blog.content}</div>
      </article>
    </>
  );
}

export default BlogDetails;
