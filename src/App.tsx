
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Detection from "./pages/Detection";
import NetworkBatch from "./pages/NetworkBatch";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#07111f] text-slate-100">
        <Sidebar />

        <main className="min-h-screen pl-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/detection" element={<Detection />} />
            <Route path="/network-batch" element={<NetworkBatch />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
