
import { useRoutes } from "react-router-dom";
import routes from "./routes/index.jsx"; 
import './App.css'

function App() {

  const element = useRoutes(routes);
  return element
}

export default App
