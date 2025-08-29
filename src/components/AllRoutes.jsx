import { Route, Routes } from "react-router-dom";

import Home from "../Pages/Home.jsx";
import About from "../Pages/About.jsx";
import Contact from "../Pages/Contact.jsx";
import Login from "../Pages/Login.jsx";
import User from "../Pages/User.jsx";
import SingleUserPage from "../Pages/SingleUserPage.jsx";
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