import React, { useState } from "react";
import { askAI } from "./api";

function Chat() {
  const [query, setQuery] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = { type: "user", text: query };
    setChat((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await askAI(query);

      const aiMessage = {
        type: "ai",
        research: res.research,
        analysis: res.analysis,
        final: res.final,
      };

      setChat((prev) => [...prev, aiMessage]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { type: "ai", final: " Error fetching response" },
      ]);
    }

    setQuery("");
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}> Multi-Agent AI Assistant</h2>

      <div style={styles.chatBox}>
        {chat.map((msg, index) => (
          <div key={index}>
            {msg.type === "user" ? (
              <div style={styles.userBubble}>{msg.text}</div>
            ) : (
              <div style={styles.aiBubble}>
                <div>
                  <strong> Research</strong>
                  <p>{msg.research}</p>
                </div>

                <div>
                  <strong> Analysis</strong>
                  <p>{msg.analysis}</p>
                </div>

                <div>
                  <strong> Final Answer</strong>
                  <p>{msg.final}</p>
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && <p> Thinking...</p>}
      </div>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything..."
        />
        <button style={styles.button} onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "60%",
    margin: "auto",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
  },
  chatBox: {
    border: "1px solid #ddd",
    padding: "15px",
    height: "500px",
    overflowY: "auto",
    borderRadius: "10px",
    background: "#f9f9f9",
  },
  userBubble: {
    background: "#007bff",
    color: "white",
    padding: "10px",
    borderRadius: "10px",
    margin: "10px 0",
    textAlign: "right",
  },
  aiBubble: {
    background: "#eaeaea",
    padding: "10px",
    borderRadius: "10px",
    margin: "10px 0",
  },
  inputBox: {
    display: "flex",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
  },
};

export default Chat;