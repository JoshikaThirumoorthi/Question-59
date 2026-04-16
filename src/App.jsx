import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [fileData, setFileData] = useState(null);
  const [message, setMessage] = useState("");
  const [highlight, setHighlight] = useState(false);
  const fileInputRef = useRef();

  // Validate file
  const validateFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 2 * 1024 * 1024; // 2MB

    if (!allowedTypes.includes(file.type)) {
      setMessage("Invalid file type");
      return false;
    }

    if (file.size > maxSize) {
      setMessage("File size exceeds limit");
      return false;
    }

    return true;
  };

  // Handle file
  const handleFile = (file) => {
    if (!validateFile(file)) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFileData({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB",
        preview: reader.result
      });
      setMessage("File uploaded successfully");
    };

    reader.readAsDataURL(file);
  };

  // Drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setHighlight(true);
  };

  const handleDragLeave = () => {
    setHighlight(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setHighlight(false);

    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  // Click fallback
  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Drag & Drop File Upload</h2>

        {/* Drop Zone */}
        <div
          className={`drop-zone ${highlight ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <p>Drag & Drop file here or click to upload</p>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            hidden
          />
        </div>

        {/* Message */}
        {message && <p className="message">{message}</p>}

        {/* Preview */}
        {fileData && (
          <div className="preview">
            <img src={fileData.preview} alt="preview" />
            <p>Name: {fileData.name}</p>
            <p>Size: {fileData.size}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;