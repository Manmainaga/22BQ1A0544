// src/pages/StatsPage.js
import React from "react";
import { Container, Typography, Box } from "@mui/material";

const StatsPage = () => {
  const data = JSON.parse(localStorage.getItem("shortUrls")) || {};

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        URL Statistics
      </Typography>
      {Object.values(data).map((entry, i) => (
        <Box key={i} sx={{ mb: 3 }}>
          <Typography>
            Short URL: <a href={`http://localhost:3000/${entry.shortcode}`} target="_blank" rel="noreferrer">{entry.shortcode}</a><br />
            Original URL: {entry.originalUrl}<br />
            Created At: {entry.createdAt}<br />
            Expires At: {entry.expiresAt}<br />
            Click Count: {entry.clickCount}<br />
            Clicks:
            <ul>
              {entry.clicks.map((click, j) => (
                <li key={j}>{click.timestamp} - {click.referrer}</li>
              ))}
            </ul>
          </Typography>
        </Box>
      ))}
    </Container>
  );
};

export default StatsPage;
