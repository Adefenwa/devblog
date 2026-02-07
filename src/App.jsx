import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Spinner from './Spinner';
import { ErrorBoundary } from 'react-error-boundary';

const About = React.lazy(() => import('./pages/About'));
const Blog = React.lazy(() => import('./pages/Blog'));
const BlogDetails = React.lazy(() => import('./pages/BlogDetails'));
const Homepage = React.lazy(() => import('./Home'));
const Nav = React.lazy(() => import('./Nav'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}
function App() {
  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Suspense fallback={<Spinner />}>
          <Nav />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/blog/:id"
              element={
                <Suspense fallback={<Spinner />}>
                  <BlogDetails />
                </Suspense>
              }
            />
            <Route
              path="/blog"
              element={
                <Suspense fallback={<Spinner />}>
                  <Blog />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;
