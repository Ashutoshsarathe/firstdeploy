import { Link, NavLink } from "react-router-dom"

export default function NavBar(){
    const Links = [
        {path: "/", title: "Home"},
        {path: "/about", title: "About"},
        {path: "/contact", title: "Contact"},
        {path: "/login", title: "Login"},
        {path: "/user", title: "User"},
    ];

    const activeStyle = {textDecoration: "none", color: "red"};
    const inActiveStyle = {textDecoration: "none", color: "blue"};

    return(
        <div style={{display:"flex", justifyContent:"space-around"}}>
            {/* 3rd Method */}
            {Links.map(({path, title}) => (
                <NavLink to={path} style={({isActive}) => {
                    return isActive ? activeStyle : inActiveStyle;
                }}>
                    {title}
                </NavLink>
            ))}

            {/* 2nd Method
            {Links.map(({path,title})=> (
                <Link to={path}>{title}</Link>
            ))} */}
            
            {/* 1st Method */}
            {/* <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link to={"/login"}>Login</Link>
            <Link to={"/user"}>User</Link> */}
        </div>
    )
}