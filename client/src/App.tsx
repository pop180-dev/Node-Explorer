import { Routes, Route, Link } from "react-router-dom";
import SessionsList from "./pages/SessionsList";
import SessionNew from "./pages/SessionNew";
import SessionDetail from "./pages/SessionDetail";
import SampleEdit from "./pages/SampleEdit";
import SampleReveal from "./pages/SampleReveal";

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="title">Blind Tasting Memo</Link>
        <nav className="nav">
          <Link to="/sessions/new" className="btn">＋ 新規</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<SessionsList />} />
        <Route path="/sessions/new" element={<SessionNew />} />
        <Route path="/sessions/:id" element={<SessionDetail />} />
        <Route path="/sessions/:id/samples/:num" element={<SampleEdit />} />
        <Route path="/sessions/:id/samples/:num/reveal" element={<SampleReveal />} />
      </Routes>
    </div>
  );
}