import React from "react";
import "./style/christmas-theme.scss";

export default function ChristmasTheme() {
  return (
    <section className="pd-christmas-banner" aria-label="Christmas greeting">
      <div className="pd-christmas-snow" aria-hidden="true">
        <span>❄</span>
        <span>✦</span>
        <span>❄</span>
      </div>
      <div className="pd-christmas-message">
        <p>Season&apos;s Greetings from Moonlight Machinery</p>
        <p className="pd-christmas-title">Merry Christmas</p>
        <span>Wishing you joy, peace, and bright new beginnings.</span>
      </div>
      <span className="pd-christmas-star" aria-hidden="true">
        ✦
      </span>
    </section>
  );
}
