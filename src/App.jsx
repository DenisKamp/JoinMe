import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/views/Home.jsx";
import Module from "./components/views/Module.jsx";
import Student from "./components/views/Student.jsx";
import Layout from "./components/layout/Layout.jsx";
import Assessment from "./components/views/Assessment.jsx";
import TestPage from "./components/views/TestPage.jsx";
import PageNotFound from "./components/views/404.jsx";

function App() {
  const loggedInUser = "cat";
  return (
    <BrowserRouter>
      <Layout loggedInUser={loggedInUser}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/module" element={<Module />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/student" element={<Student />} />
          <Route path="/testpage" element={<TestPage />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
