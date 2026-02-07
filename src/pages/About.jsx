import { useNavigate } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';

function About() {
  const Navigate = useNavigate();
  return (
    <>
      <section>
        <button
          className="flex justify-center items-center gap-2 mx-5 my-5 bg-black hover:opacity-75 rounded-md px-5 py-2 text-white font-semibold text-sm transition delay-150 duration-300 ease-in-out hover:translate-y-0.5 hover:scale-110"
          onClick={() => Navigate(-1)}
        >
          <MoveLeft size={14} strokeWidth={1.25} /> Go Back
        </button>
        <div className="bg-white border border-solid border-gray-200 px-6 py-5 rounded-xl text-left w-2/3 min-w-96 mx-auto my-3">
          <h1 className="text-center font-semibold text-lg text-black">
            About DevBlog
          </h1>
          <span className="text-sm">
            <p>
              This blog was created for developers who are learning, building,
              breaking things, and learning again. Whether you’re just starting
              out, switching into tech, or trying to sharpen your skills, this
              space exists to make the journey clearer, less overwhelming, and
              more practical. Here, we focus on:
            </p>
            <ul>
              <li>
                Breaking down complex concepts into simple, understandable ideas
              </li>
              <li>Sharing real examples, not just theory</li>
              <li>
                Exploring tools, frameworks, and best practices developers
                actually use
              </li>
              <li>Learning by building — mistakes included</li>
            </ul>
          </span>
        </div>
        <div className="bg-white border border-solid border-gray-200 px-6 py-5 rounded-xl text-left w-2/3 min-w-96 mx-auto my-3">
          <h1 className="text-center font-semibold text-lg text-black">
            Why This Blog Exists
          </h1>
          <span className="text-sm">
            <p>
              Learning to code can feel confusing, lonely, and fast-moving.
              Documentation can be intimidating, tutorials can skip steps, and
              it’s easy to feel stuck. This blog exists to:
            </p>
            <ul>
              <li>Fill in the gaps tutorials often miss</li>
              <li>Explain the why, not just the how</li>
              <li>Help developers build confidence, one concept at a time</li>
            </ul>
          </span>
        </div>
      </section>
    </>
  );
}

export default About;
