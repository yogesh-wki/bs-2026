import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"
import GroupsPage from "./pages/groups"
import UnauthLayout from "./components/unauth-layout"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UnauthLayout/>}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route path="/" element={<GroupsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App