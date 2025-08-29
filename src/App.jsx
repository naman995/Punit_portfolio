import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProjectDetail from "../src/components/ProjectDetails/index"; // your project detail page
import Home from "../src/components/Home/index"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/project-details" element={<ProjectDetail />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
