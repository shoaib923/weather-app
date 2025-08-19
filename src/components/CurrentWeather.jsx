import React from "react";
import { Card, Box, Typography, Grid, Paper } from "@mui/material";
import {
  Thermostat,
  Air,
  Water,
  Compress,
  WbSunny,
  Opacity,
  Cloud,
} from "@mui/icons-material";

function CurrentWeather({ weather, theme }) {
  if (!weather?.current?.condition) return null;

  const weatherMetrics = [
    {
      label: "Feels like",
      value: `${weather.current.feelslike_c}°C`,
      icon: (
        <Thermostat
          sx={{ color: theme.accentColor || "#ff6b6b", fontSize: 28 }}
        />
      ),
    },
    {
      label: "Wind",
      value: `${weather.current.wind_kph} kph ${weather.current.wind_dir}`,
      icon: (
        <Air sx={{ color: theme.accentColor || "#4ecdc4", fontSize: 28 }} />
      ),
    },
    {
      label: "Humidity",
      value: `${weather.current.humidity}%`,
      icon: (
        <Water sx={{ color: theme.accentColor || "#45b7d1", fontSize: 28 }} />
      ),
    },
    {
      label: "Pressure",
      value: `${weather.current.pressure_mb} mb`,
      icon: (
        <Compress sx={{ color: theme.accentColor || "#96ceb4", fontSize: 28 }} />
      ),
    },
    {
      label: "UV Index",
      value: weather.current.uv,
      icon: (
        <WbSunny sx={{ color: theme.accentColor || "#feca57", fontSize: 28 }} />
      ),
    },
    {
      label: "Precipitation",
      value: `${weather.current.precip_mm} mm`,
      icon: (
        <Opacity sx={{ color: theme.accentColor || "#74b9ff", fontSize: 28 }} />
      ),
    },
    {
      label: "Cloud Cover",
      value: `${weather.current.cloud}%`,
      icon: (
        <Cloud sx={{ color: theme.accentColor || "#a29bfe", fontSize: 28 }} />
      ),
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        px: { xs: 2, md: 4 },
        py: 5,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: "1100px",
          background: theme.cardBackground,
          borderRadius: 6,
          boxShadow: `0 6px 20px ${theme.textColor}22`,
          p: { xs: 3, md: 5 },
        }}
      >
        {/* Temperature & Icon */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          {weather.current.condition.icon && (
            <Box
              sx={{
                width: 110,
                height: 110,
                mx: "auto",
                borderRadius: "50%",
                background: theme.cardBackground,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
                boxShadow: `0 6px 18px ${theme.textColor}20`,
              }}
            >
              <img
                src={weather.current.condition.icon}
                alt={weather.current.condition.text}
                style={{ width: 65, height: 65 }}
              />
            </Box>
          )}
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "3.2rem", md: "5rem" },
              background: `linear-gradient(90deg, ${theme.accentColor || "white"}, ${theme.textColor})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.1,
            }}
          >
            {weather.current.temp_c}°
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mt: 1,
              textAlign: "center",
              color: theme.textColor,
              fontWeight: 600,
              opacity: 0.9,
            }}
          >
            {weather.current.condition.text}
          </Typography>
        </Box>

        {/* Metrics Grid */}
        <Grid container spacing={3} justifyContent="center">
          {weatherMetrics.map((metric, index) => (
            <Grid key={index} xs={6} sm={4} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 4,
                  background: theme.cardBackground,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  boxShadow: `0 4px 12px ${theme.textColor}15`,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px) scale(1.03)",
                    boxShadow: `0 8px 24px ${theme.textColor}33`,
                  },
                }}
              >
                <Box sx={{ mb: 1 }}>{metric.icon}</Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: theme.textColor,
                    mb: 0.5,
                    opacity: 0.8,
                  }}
                >
                  {metric.label}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: theme.textColor }}
                >
                  {metric.value}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Card>
    </Box>
  );
}

export default CurrentWeather;
