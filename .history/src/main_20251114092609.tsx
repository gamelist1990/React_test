import { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
import { SimpleModal } from "./components/Modal";

const App = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="main">
      <h1>こんにちは、ReactとTypeScriptの世界へようこそ！</h1>
      <p>これはViteを使用した学習用の簡単なWebアプリです。</p>

      <button className="main-button" onClick={() => setIsOpen(true)}>
        クリックしてね
      </button>



      // Modalコンポーネントの使用例
      <SimpleModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="サンプルモーダル"
      >
        <p>
          <strong>重要:</strong>このモーダルは<strong>Modal.tsx</strong>
          で描画されています。
          <br></br>
          オーバーレイをクリックするか、Escキーで閉じられます。
        </p>
      </SimpleModal>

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
