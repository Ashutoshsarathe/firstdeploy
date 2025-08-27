import React from 'react'
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function SingleUserPage() {
    const val = useParams();
    console.log(val);
  const [user, setUser] = useState([]);

  const getData = () => {
    return fetch(`https://reqres.in/api/users/${val.user_id}`, {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }).then((res) => res.json());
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
        <div 
          key={user.id} 
          style={{
            color: "black",
            margin: "20px",
            padding: "20px",
            border: "1px solid teal"
          }}
        >
          <img src={user.avatar} width="250px" alt={`Avatar of ${user.first_name}`} />
          <h1>Id: {user.id}</h1>
          <h2>Name: {user.first_name} {user.last_name}</h2>
          <p>Email Id: {user.email}</p>
        </div>
  );
};


