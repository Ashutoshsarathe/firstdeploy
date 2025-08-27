import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function User (){
  const [user, setUser] = useState([]);

  const getData = () => {
    return fetch("https://reqres.in/api/users", {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }).then((res) => {
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
      return res.json();
    });
  };

  const fetchandGetUser = async () => {
    try {
      const data = await getData();
      setUser(data.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchandGetUser();
  }, []);

  return (
    <div>
      {user.map((el) => (
        <div 
          key={el.id} 
          style={{
            color: "black",
            margin: "20px",
            padding: "20px",
            border: "1px solid teal"
          }}
        >
          <img src={el.avatar} width="250px" alt={`Avatar of ${el.first_name}`} />
          <h1>Id: {el.id}</h1>
          <h2>Name: {el.first_name} {el.last_name}</h2>
          <p>Email Id: {el.email}</p>
          <Link to={`/users/${el.id}`}>More Info</Link>
        </div>
      ))}
    </div>
  );
};

