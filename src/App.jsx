import { BrowserRouter,Route, Routes } from 'react-router-dom';
import Home from './components/views/Home.jsx';
import Module from './components/views/Module.jsx';
import Student from './components/views/Student.jsx';
import Layout from './components/layout/Layout.jsx';
import Assessment from './components/views/Assessment.jsx';
import PageNotFound from './components/views/404.jsx';

//commit test 1.0 - github desktop
//my comment
//another comment
function App() {
  const loggedInUser= 'Steve';
  return (
    <BrowserRouter>
      <Layout loggedInUser={loggedInUser}>
        <Routes>
          <Route path = "/" element = {<Home />} />
         <Route path = "/module" element = {<Module />} />
         <Route path = "/assessment/:ModuleID" element = {<Assessment />} />
          <Route path = "/student" element = {<Student />} />
          <Route path="/*" element={<PageNotFound/>} />
        </Routes>  
      </Layout>  
   </BrowserRouter>
  )
}

export default App


//Testing github