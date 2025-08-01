// src/pages/ShortenerPage.js
import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Grid,
  Box,
} from "@mui/material";
import { logEvent } from "../LoggingMiddleware/logger";


const token = "bearer"; // Replace with your actual token

const ShortenerPage = () => {
  const [entries, setEntries] = useState([
    { originalUrl: "", shortcode: "", validity: "" },
  ]);
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const addField = () => {
    if (entries.length < 5) {
      setEntries([...entries, { originalUrl: "", shortcode: "", validity: "" }]);
    }
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const isAlphanumeric = (str) => /^[a-z0-9]+$/i.test(str);

  const handleSubmit = () => {
    const newResults = [];
    entries.forEach((entry, i) => {
      if (!isValidUrl(entry.originalUrl)) {
        alert(`Invalid URL at entry ${i + 1}`);
        return;
      }

      const shortcode = entry.shortcode || Math.random().toString(36).substring(2, 7);
      const validity = parseInt(entry.validity) || 30;
      const createdAt = new Date();
      const expiresAt = new Date(createdAt.getTime() + validity * 60000);

      const result = {
        ...entry,
        shortcode,
        createdAt: createdAt.toISOString(),
        expiresAt: expiresAt.toISOString(),
        clickCount: 0,
        clicks: [],
      };

      logEvent("frontend", "info", "page", `Shortened URL created: ${shortcode}`, token);
      newResults.push(result);
    });

    setResults(newResults);
    const prev = JSON.parse(localStorage.getItem("shortUrls")) || {};
    const combined = { ...prev };

    newResults.forEach((res) => {
      combined[res.shortcode] = res;
    });

    localStorage.setItem("shortUrls", JSON.stringify(combined));
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        URL Shortener
      </Typography>
      {entries.map((entry, index) => (
        <Box key={index} sx={{ mb: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                label="Original URL"
                fullWidth
                value={entry.originalUrl}
                onChange={(e) => handleChange(index, "originalUrl", e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                label="Shortcode (optional)"
                fullWidth
                value={entry.shortcode}
                onChange={(e) => handleChange(index, "shortcode", e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                label="Validity (mins)"
                fullWidth
                value={entry.validity}
                onChange={(e) => handleChange(index, "validity", e.target.value)}
              />
            </Grid>
          </Grid>
        </Box>
      ))}
      <Button variant="outlined" onClick={addField} disabled={entries.length >= 5}>
        + Add More
      </Button>
      <Button variant="contained" onClick={handleSubmit} sx={{ ml: 2 }}>
        Shorten
      </Button>

      {results.map((res, i) => (
        <Box key={i} sx={{ mt: 2 }}>
          <Typography>
            Short URL: <a href={`http://localhost:3000/${res.shortcode}`} target="_blank" rel="noreferrer">localhost:3000/{res.shortcode}</a> <br />
            Expires At: {res.expiresAt}
          </Typography>
        </Box>
      ))}
    </Container>
  );
};

export default ShortenerPage;
