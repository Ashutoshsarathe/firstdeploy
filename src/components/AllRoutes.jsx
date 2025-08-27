import { Route, Routes } from "react-router-dom";

import About from "../pages/About.jsx";
import Home from "../pages/Home.jsx";
import User from "../pages/User.jsx";
import Contact from "../pages/contact.jsx";
import Login from "../pages/Login.jsx";
import SingleUserPage from "../pages/SingleUserPage.jsx";
import NotFound from "../Pages/NotFound.jsx";
import PrivateRoute from "../Pages/PrivateRoute.jsx";

export default function AllRoutes() {
    return (
        <div style={{ textAlign: "center", color: "green", margin: "20px" }}>
            <Routes>
                <Route path="/" element={
                    <PrivateRoute>
                        <About />
                    </PrivateRoute>} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/user" element={
                    <PrivateRoute>
                        <User />
                    </PrivateRoute>
                } />
                {/* params parameter */}
                <Route path="/users/:user_id" element={<SingleUserPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    )
}