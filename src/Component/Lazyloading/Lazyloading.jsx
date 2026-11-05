import { lazy, Suspense, useState } from "react";
const Test = lazy(() => import("./Test.jsx"));

const Lazyloading = () => {
  const [load, setLoad] = useState(false);
  return (
    <div>
      <h1>Lazy Loading</h1>
      {load ? (
        <Suspense fallback={<h6>Loading......</h6>}>
          <Test />
        </Suspense>
      ) : null}
      <button onClick={() => setLoad(true)}>Load User</button>
    </div>
  );
};

export default Lazyloading;
