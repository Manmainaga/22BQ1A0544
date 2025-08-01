// src/pages/RedirectPage.js
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const store = JSON.parse(localStorage.getItem("shortUrls")) || {};
    const entry = store[shortcode];

    if (entry) {
      const click = {
        timestamp: new Date().toISOString(),
        referrer: document.referrer || "direct",
      };
      entry.clicks.push(click);
      entry.clickCount += 1;
      store[shortcode] = entry;
      localStorage.setItem("shortUrls", JSON.stringify(store));
      window.location.href = entry.originalUrl;
    } else {
      alert("Invalid or expired link");
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
};

export default RedirectPage;
