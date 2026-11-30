import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import { Shell } from "./components";
import Home from "./pages/Home";
import About from "./pages/About";
import Vision from "./pages/Vision";
import Goals from "./pages/Goals";
import Wishlist from "./pages/Wishlist";
import Bucket from "./pages/Bucket";
import Now from "./pages/Now";
import Experiments from "./pages/Experiments";
import Journal from "./pages/Journal";
import Lessons from "./pages/Lessons";
import Future from "./pages/Future";
import Archive from "./pages/Archive";
import Guestbook from "./pages/Guestbook";
import Chapters from "./pages/Chapters";
import Surprise from "./pages/Surprise";
import NotFound from "./pages/NotFound";
import Login from "./admin/Login";
import Desk from "./admin/Desk";

function Public() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

function RequireAuth() {
  const { username } = useAuth();
  const token = sessionStorage.getItem("chapter25.token");
  if (!token) return <Navigate to="/admin/login" replace />;
  if (!username) return <p className="bg-paper px-6 py-24 text-center font-hand text-4xl text-sea">Opening the desk…</p>;
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Public />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/bucket" element={<Bucket />} />
        <Route path="/now" element={<Now />} />
        <Route path="/experiments" element={<Experiments />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/future" element={<Future />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/guestbook" element={<Guestbook />} />
        <Route path="/chapters" element={<Chapters />} />
        <Route path="/surprise" element={<Surprise />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/admin/login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route path="/admin" element={<Desk />} />
      </Route>
    </Routes>
  );
}
