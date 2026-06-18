import React, { useState } from "react";
import jsPDF from "jspdf";

const TextEditor = () => {
  const [text, setText] = useState("");
  const [previousText, setpreviousText] = useState("");
  const [fontSize, setFontSize] = useState(18);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [darkMode, setDarkMode] = useState(false);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;

      setText(text + " " + voiceText);
    };

    recognition.start();
  };

  const speakText = () => {
    const speech = new SpeechSynthesisUtterance(text);

    window.speechSynthesis.speak(speech);
  };

  const clearText = () => {
    setpreviousText(text);
    setText("");
  };

  const convertUppercase = () => {
    setpreviousText(text);

    setText(text.toUpperCase());
  };

  const convertLowercase = () => {
    setpreviousText(text);

    setText(text.toLowerCase());
  };

  const undoText = () => {
    setText(previousText);
  };

  const capitalizeText = () => {
    const capitalized = text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    setText(capitalized);
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);

    alert("Text Copied");
  };

  const cutText = async () => {
    await navigator.clipboard.writeText(text);

    setText("");

    alert("Text Cut");
  };

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text(text, 10, 10);

    doc.save("text-editor.pdf");
  };

  const words = text.split(" ").filter((word) => word !== "");
  const lines = text === "" ? 0 : text.split("\n").length;

  return (
    <div
      className={
        darkMode ? "container mt-5 bg-dark text-light p-4 rounded" : "container mt-5 bg-light text-dark p-4 rounded"
      }>
      <h1 className="mb-4">Text Editor</h1>

      <button className="btn btn-dark mb-3" onClick={toggleMode}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="mt-3">
        <label className="me-2">Select Font:</label>

        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="form-select">
          <option value="Arial">Arial</option>

          <option value="Verdana">Verdana</option>

          <option value="Georgia">Georgia</option>

          <option value="Courier New">Courier New</option>

          <option value="Times New Roman">Times New Roman</option>
        </select>
      </div>

      <textarea
        className="form-control"
        rows="10"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={true}
        placeholder="Write something..."
        style={{ fontSize: `${fontSize}px`, fontFamily: fontFamily }}></textarea>

      <div className="mt-3">
        <button className="btn btn-primary mt-3 ms-2" onClick={startListening}>
          🎤 Mic
        </button>

        <button className="btn btn-info mt-3 ms-2" onClick={speakText} disabled={text.length === 0}>
          🔊 Speak
        </button>

        <button className="btn btn-dark" onClick={() => setFontSize(fontSize + 2)}>
          Increase Font
        </button>

        <button className="btn btn-secondary ms-2" onClick={() => setFontSize(fontSize - 2)}>
          Decrease Font
        </button>
      </div>

      <button className="btn btn-danger mt-3" onClick={clearText} disabled={text.length === 0}>
        Clear
      </button>

      <button className="btn btn-success mt-3 ms-2" onClick={convertUppercase} disabled={text.length === 0}>
        Uppercase
      </button>

      <button className="btn btn-warning mt-3 ms-2" onClick={convertLowercase} disabled={text.length === 0}>
        Lowercase
      </button>

      <button className="btn btn-secondary mt-3 ms-2" onClick={undoText}>
        Undo
      </button>

      <button className="btn btn-primary mt-3 ms-2" onClick={copyText} disabled={text.length === 0}>
        Copy
      </button>

      <button className="btn btn-danger mt-3 ms-2" onClick={cutText} disabled={text.length === 0}>
        Cut
      </button>

      <button className="btn btn-info mt-3 ms-2" onClick={capitalizeText} disabled={text.length === 0}>
        Capitalize
      </button>

      <button className="btn btn-dark mt-3 ms-2" onClick={downloadPDF} disabled={text.length === 0}>
        📄 Download PDF
      </button>

      <div className="mt-4">
        <h5>Word Count: {words.length}</h5>
        <h5>Character Count: {text.length}</h5>

        <h5>Line Count: {lines}</h5>
      </div>
    </div>
  );
};

export default TextEditor;
