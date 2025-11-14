import React from "react";
import ReactDOM from "react-dom/client";

const App = () => {
  return (
    <div className="app">
      <h1>こんにちは、ReactとTypeScriptの世界へようこそ！</h1>
      <p>これはViteを使用した学習用の簡単なWebアプリです。</p>
    </div>

    <div className="test"
    
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(<App />);
