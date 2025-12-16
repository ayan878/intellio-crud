import React from "react";
import StundentRecord from "./StundentRecord";
import Login from "./Login";
import { Routes, Route } from "react-router-dom";

function App() {
  // const router = createBro
  return (
    <div>
      <Routes>
        <Route path="/">
          <Route path="*" element={<Login />} />
        </Route>
      </Routes>

      {/* <Login/>
      <StundentRecord /> */}
    </div>
  );
}

export default App;
