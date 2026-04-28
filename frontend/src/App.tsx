import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"
import GroupsPage from "./pages/groups"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<LoginPage/>} />
        <Route path="register" element={<RegisterPage/>} />
        <Route path="groups" element={<GroupsPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App