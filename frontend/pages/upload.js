import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

export default function UploadCSV() {
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!file) return setError("Please select a CSV file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = Cookies.get("token");
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/upload`,
        formData,
        { headers }
      );

      setSuccess("CSV uploaded and distributed successfully!");
      setFile(null);
    } catch (err) {
      console.error(err);
      setError("Failed to upload CSV");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Upload CSV</h1>
      <form
        onSubmit={handleUpload}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "300px",
        }}
      >
        <input
          type="file"
          accept=".csv, .xlsx, .xls"
          onChange={(e) => setFile(e.target.files[0])}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Upload
        </button>
      </form>
    </div>
  );
}
