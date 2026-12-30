import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutUs from "./components/Aboutus";
import ContactUs from "./components/ContactUs";
import Navbar from "./components/Navbar";
import Productgrid from "./components/Productgrid";
import Profile from "./components/Profile";
import Example from "./components/Demo";
import Blogs from "./components/Blogs";
import DynamicStyling from "./components/DynamicStyling";

function App() {

  return (

    <>
      <BrowserRouter>
        
        <Navbar />

        <Routes>
{/* 
          <Route path="/" element={<Example />} /> */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/products" element={<Productgrid />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/dynamic" element={<DynamicStyling />} />
        
        
        </Routes>

      </BrowserRouter>

    </>
  );
}

export default App;