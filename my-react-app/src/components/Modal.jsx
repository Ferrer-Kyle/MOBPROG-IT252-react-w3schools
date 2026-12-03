function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>About Me</h2>
        <p>
          Hello! I am Kyle Cydney B. Ferrer, a 2nd year BSIT student at Asia Pacific College.
        </p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Modal;
