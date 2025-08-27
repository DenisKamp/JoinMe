import { BrowserRouter, Route, Routes } from "react-router-dom";
import {AuthProvider} from './components/auth/useAuth.jsx';
import Home from "./components/views/Home.jsx";
import Module from "./components/views/Module.jsx";
import Proposal from "./components/views/Proposal.jsx";
import Layout from "./components/layout/Layout.jsx";
import Assessment from "./components/views/Assessment.jsx";
import  Grouping from "./components/views/Grouping.jsx";
import PageNotFound from "./components/views/404.jsx";
import Login from "./components/views/Login.jsx";

//commit test 1.0 - github desktop
//my comment
//another comment
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/module" element={<Module />} />
            <Route path="/assessment/:ModuleID" element={<Assessment />} />
            <Route path="/proposal/:selectedAssessmentID" element={<Proposal />} />
            <Route path="/login" element={<Login />} />
            <Route path="/assessment/:AssessmentID/grouping"  element = {<Grouping/>}/>
            <Route path="/*" element={<PageNotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

//Testing github
