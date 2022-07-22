import './App.css';
import { Route, Routes } from "react-router-dom"
import Home from './views/home.js'
import Login from './views/login.js'
import Register from './views/register.js'
import Protection from './components/protection'
import ProtectionToHome from './components/protectionToHome'
import Menu from './views/menu.js'
import History from './views/history.js'
import Table from './views/table.js'
import Booking from './views/booking.js'
function App() {
  return (
    <div>
      <Routes>
        <Route path="/login" element={
          <ProtectionToHome>
            <Login />
          </ProtectionToHome>}>
        </Route>
        <Route path="/register" element={
          <ProtectionToHome>
            <Register />
          </ProtectionToHome>}>
        </Route>
        <Route path="/" element={
          <Protection>
            <Home />
          </Protection>} >
        </Route>
        {/* <Route path="/history" element={
          <Protection>
            <History />
          </Protection>} >
        </Route> */}
        <Route path="/menu" element={
          <Protection>
            <Menu />
          </Protection>} >
        </Route>
        <Route path="/tables" element={
          <Protection>
            <Table />
          </Protection>} >
        </Route>
        <Route path="/booking" element={
          <Protection>
            <Booking />
          </Protection>} >
        </Route>
      </Routes>
    </div>
  );
}

export default App;