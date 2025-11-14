import ReactDOM from "react-dom/client";
import "./style.css";


const App = () => {
  return (
    <div className="main">
      <h1>こんにちは、ReactとTypeScriptの世界へようこそ！</h1>
      <p>これはViteを使用した学習用の簡単なWebアプリです。</p>

      <button className="main-button" onClick={() => alert("ボタンがクリックされました！")}>
        クリックしてね
      </button>


      <Modal>
        <h2>モーダルウィンドウ</h2>
        <p>これはモーダルコンポーネントの例です。</p>
        <button onClick={() => alert("モーダル内のボタンがクリックされました！")}>
          モーダルボタン
        </button>
      </Modal>

    </div>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(<App />);
