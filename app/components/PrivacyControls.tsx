"use client";

export default function PrivacyControls() {
  const reviewChoice = () => {
    localStorage.removeItem("tcp:analytics-consent");
    window.location.reload();
  };
  return <button className="privacyChoiceButton" type="button" onClick={reviewChoice}>Review analytics choice</button>;
}
