import React, { useState } from "react";

function FirstPage({ setPage, setUsername }) {
  const [isLogin, setIsLogin] = useState(true);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return alert("Please enter a username!");
    setUsername(input.trim());
    setPage("home");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder={isLogin ? "Username" : "Choose a username"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">{isLogin ? "Login" : "Register"}</button>
        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span style={styles.link} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 400,
    margin: "50px auto",
    padding: 20,
    background: "#e0f2ff",
    borderRadius: 15,
    textAlign: "center",
  },
  title: {
    color: "#007acc",
    marginBottom: 20,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  link: {
    color: "#007acc",
    cursor: "pointer",
  },
};

export default FirstPage;
