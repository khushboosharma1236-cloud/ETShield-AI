import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Otp() {
  const [otp, setOtp] = useState(["", "", "","",""]); // 5 box
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "+919876543210";

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && e.target.nextSibling) {
      e.target.nextSibling.focus();
    }
  };

  const handleVerify = async () => {
    const finalOtp = otp.join("");
    console.log("Sending OTP:", finalOtp); // debug ke liye

    const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: phone.replace("+91","").replaceAll("",""),otp: finalOtp })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      navigate("/home");
    } else {
      alert(data.message);
    }
  };

  return (
   <div style={{
    background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    height: "100vh",
    width: "100%",
    paddingTop: "100px",
    fontFamily: "Arial"
  }}>
    
      <div style={{ width: "340px", margin: "0 auto", color: "white" }}>

        <h2 style={{ fontSize: "26px", fontWeight: "bold", margin: 0 }}>
          Verify OTP
        </h2>

        <p style={{ fontSize: "14px", opacity: 0.9, marginBottom: "40px" }}>
          Code sent to {phone}
        </p>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px" }}>
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={data}
              onChange={(e) => handleChange(e, index)}
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "rgba(255,255,255,0.2)",
                textAlign: "center",
                fontSize: "24px",
                color: "white",
                outline: "none"
              }}
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "rgba(255,255,255,0.25)",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Verify & Continue
        </button>

      </div>
    </div>
  );
}