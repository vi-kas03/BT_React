import React, { useEffect, useState } from "react";

function OtpTimer() {
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds countdown

  useEffect(() => {
    if (timeLeft === 0) {
      alert("⏰ OTP expired!");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    // Cleanup the interval when component unmounts or timeLeft changes
    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>OTP Timer</h2>
      <p>Time left: {timeLeft} seconds</p>
    </div>
  );
}

export default OtpTimer;
