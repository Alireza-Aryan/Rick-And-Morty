import { XCircleIcon } from "@heroicons/react/24/outline";

function Modal({ isOpen, setIsOpen, title, children }) {
  if (!isOpen) return null;
  return (
    <div>
      <div className="backdrop" onClick={() => setIsOpen(false)}></div>
      <div className="modal">
        <div className="modal__header">
          <h2 className="title">{title}</h2>
          <button onClick={() => setIsOpen(false)}>
            <XCircleIcon className="icon close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
