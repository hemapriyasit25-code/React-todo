import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() 
{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => 
  {
   
    if (email.trim() === "" || password.trim() === "") 
    {
       alert("Please fill all fields!");
       return;
    }

    
    localStorage.setItem("usermail", email);
    navigate("/home"); 
  };

  return (
    <div
      style = 
      {{
        background: "linear-gradient(to right, #ff9a9e, #fad0c4)",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style = 
        {{
          backgroundColor: "white",
          padding: "40px 60px",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h1
          style =
          {{
            color: "#ff5e62",
            marginBottom: "30px",
            fontWeight: "bold",
          }}
        >
          Welcome Back 👋
        </h1>

        <form onSubmit = {handleSubmit}>
          <input
            type = "email"
            placeholder = "Enter your email"
            value = {email}
            onChange = {(e) => setEmail(e.target.value)}
            style = 
            {{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              marginBottom: "20px",
              fontSize: "16px",
            }}
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style =
            {{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              marginBottom: "20px",
              fontSize: "16px",
            }}
          />
          <br />

          <button
            type="submit"
            style =
            {{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              backgroundColor: "#ff5e62",
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>

        <p style = 
             {{ 
                 marginTop: "20px", 
                 color: "gray" 
              }}>
          New here? 
            <span style =
                {{ 
                   color: "#ff5e62", 
                   cursor: "pointer" 
                   }}>Sign Up
            </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
