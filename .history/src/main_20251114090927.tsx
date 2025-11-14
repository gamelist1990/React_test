import ReactDOM from "react-dom/client";
import "./style.css";


const App = () => {
  return (
    //ここにコンポーネントの内容を書くまぁHTMLっぽい感じで
    <div className="main">
      <h1>こんにちは、ReactとTypeScriptの世界へようこそ！</h1>
      <p>これはViteを使用した学習用の簡単なWebアプリです。</p>

      <button className="main-button" onClick={() => alert("ボタンがクリックされました！")}>
        クリックしてね
      </button>


      <footer className="footer">
        <p>© 2025 学習用TSX</p>
      </footer>

    </div>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(<App />);
