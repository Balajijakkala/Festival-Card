import { useState } from "react";
import "./index.css";

export default function Card() {
  const [open, setOpen] = useState(false);

  return (
    <div className="screen-wrapper">
      {/* Open Button */}
      {!open && (
        <button onClick={() => setOpen(true)} className="open-btn">
          Open
        </button>
      )}

      {/* Card */}
      {open && (
        <div className="card-container">
          <button onClick={() => setOpen(false)} className="close-btn">
            ✖
          </button>

          <h2 className="heading-main">Happy</h2>
          <h2 className="heading-sub">Ganesh</h2>
          <h3 className="festival-title">CHATURTHI</h3>

          <p className="small-text">Wishing You A Joyous</p>
          <h3 className="big-title">Ganesh Chaturthi</h3>

          <p className="highlight-text">✨ Ganpati Bappa Morya ✨</p>
          <p className="description-text">
            May Lord Ganesha bless you with
            <br /> wisdom, happiness, and prosperity
          </p>

          <div className="decor-section">
            <div className="decor-icons">
              <span>🪔</span>
              <span>✨</span>
              <span>🕉️</span>
              <span>✨</span>
              <span>🪔</span>
            </div>
            <p className="decor-text">✨ Spread Love • Light • Positivity ✨</p>
          </div>
        </div>
      )}
    </div>
  );
}
