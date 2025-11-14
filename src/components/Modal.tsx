import { useEffect } from "react";
import { createPortal } from "react-dom";


//型
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
};

//関数 SimpleModalの定義
function SimpleModal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 id="modal-title">{title ?? "モーダル"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        // モーダルの内容がここに入る
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          <button className="main-button" onClick={onClose}>閉じる</button>
        </div>
      </div>
    </div>,
    document.body
  );
}


//エクスポート
export { SimpleModal };