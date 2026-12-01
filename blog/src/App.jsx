import { BrowserRouter,Router,Route, Routes } from "react-router-dom";
import BlogPage from "./page/Blogpage";
import DetailsPage from "./page/DetailsPage";


function App() {
  return (
    <BrowserRouter>
    <Routes> 
      <Route path="/" element={<BlogPage />} />
      <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>
      </BrowserRouter>
    
  );
}

export default App;