import { auth } from "./firebase.js";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

let confirmationResult;

// 🔹 Send OTP
window.sendOtp = async function () {
  const raw = document.getElementById("phone").value.trim();
  const phone = "+91" + raw;

  // 🔒 Basic validation
  if (!raw || raw.length !== 10) {
    if (window.showError) {
      window.showError("Enter valid 10-digit phone number");
    } else {
      alert("Enter valid phone number");
    }
    return;
  }

  try {
    // 🔄 Show loading (for styled UI)
    if (window.setLoading) {
      window.setLoading("sendOtpBtn", true);
    }

    // ✅ Create reCAPTCHA only once
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        }
      );

      await window.recaptchaVerifier.render();
    }

    const appVerifier = window.recaptchaVerifier;

    // 🔥 Send OTP
    confirmationResult = await signInWithPhoneNumber(
      auth,
      phone,
      appVerifier
    );

    console.log("OTP sent to:", phone);

    // ✅ Switch to OTP-entry UI (for styled page).
    // NOTE: We do NOT call showSuccess() here — that screen is
    // reserved for after login is fully verified. Calling it here
    // was overriding showOtpStep() and skipping straight to the
    // "You're in" screen before the user could even enter the OTP.
    if (window.showOtpStep) {
      window.showOtpStep(raw);
    } else {
      alert("OTP sent successfully");
    }

  } catch (error) {
    console.error("OTP Error:", error);

    // ❗ Reset reCAPTCHA if failed
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }

    if (window.showError) {
      window.showError("Failed to send OTP. Try again.");
    } else {
      alert("Error sending OTP ❌");
    }

  } finally {
    // 🔄 Stop loading
    if (window.setLoading) {
      window.setLoading("sendOtpBtn", false);
    }
  }
};

// 🔹 Verify OTP
window.verifyOtp = async function () {

  // 🔥 Detect if OTP boxes exist (styled UI)
  let otp = "";

  const otpBoxes = document.querySelectorAll(".otp-box");

  if (otpBoxes.length > 0) {
    // ✅ Styled UI → read from boxes
    otp = [...otpBoxes].map(b => b.value).join("");
  } else {
    // ✅ Simple UI → read from input
    otp = document.getElementById("otp").value.trim();
  }

  console.log("OTP:", otp); // DEBUG

  if (!otp || otp.length !== 6) {
    if (window.showError) {
      window.showError("Enter valid 6-digit OTP");
    } else {
      alert("Enter valid 6-digit OTP");
    }
    return;
  }

  if (!confirmationResult) {
    if (window.showError) {
      window.showError("Please request OTP first");
    } else {
      alert("Please request OTP first");
    }
    return;
  }

  try {
    if (window.setLoading) {
      window.setLoading("verifyOtpBtn", true);
    }

    const result = await confirmationResult.confirm(otp);
    const user = result.user;

    const idToken = await user.getIdToken();

    // Get the name entered by the user
    const name = document.getElementById("name").value.trim();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        token: idToken,
        name: name,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    console.log("Backend response:", data);

    // ✅ NOW it's correct to show the success screen — login is
    // actually complete at this point.
    if (window.showSuccess) {
      window.showSuccess("Login successful! Redirecting…");
    }

    setTimeout(() => {
      window.location.href = data.redirectTo;
    }, 1000);

  } catch (error) {
    console.error("Verify Error:", error);

    if (window.showError) {
      window.showError(error.message || "Invalid OTP ❌");
    } else {
      alert(error.message || "Invalid OTP ❌");
    }

  } finally {
    if (window.setLoading) {
      window.setLoading("verifyOtpBtn", false);
    }
  }
};

// 🔹 Resend OTP — reuses sendOtp, but clears old OTP boxes first
window.resendOtp = async function () {
  const otpBoxes = document.querySelectorAll(".otp-box");
  otpBoxes.forEach(b => { b.value = ""; });

  const hiddenOtp = document.getElementById("otp");
  if (hiddenOtp) hiddenOtp.value = "";

  await window.sendOtp();
};