import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { useState } from "react";
import Layout from "./components/layout/Layout";
function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <BrowserRouter>
    <Layout isAdmin={isAdmin} setIsAdmin={setIsAdmin}>
      <Routes>
        <Route path="/" element={<Dashboard isAdmin={isAdmin}/>} />
        <Route path="/transactions" element={<Transactions isAdmin={isAdmin}/>} />
        <Route path="/insights" element={<Insights isAdmin={isAdmin}/>} />
      </Routes>
    </Layout>
    </BrowserRouter>
  );
}

export default App;