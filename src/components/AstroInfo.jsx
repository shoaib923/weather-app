import React from "react";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import { WbSunny, Brightness2, NightsStay, LightMode, DarkMode, Circle } from "@mui/icons-material";

function AstroInfo({ astro, theme }) {
  const getMoonPhaseIcon = (phase) => {
    const phaseIcons = {
      "New Moon": <Circle sx={{ color: theme.textColor, fontSize: 28 }} />,
      "Waxing Crescent": <Brightness2 sx={{ color: "#f39c12", fontSize: 28 }} />,
      "First Quarter": <Brightness2 sx={{ color: "#e74c3c", fontSize: 28 }} />,
      "Waxing Gibbous": <Brightness2 sx={{ color: "#3498db", fontSize: 28 }} />,
      "Full Moon": <Circle sx={{ color: "#f1c40f", fontSize: 28 }} />,
      "Waning Gibbous": <Brightness2 sx={{ color: "#9b59b6", fontSize: 28 }} />,
      "Last Quarter": <Brightness2 sx={{ color: "#1abc9c", fontSize: 28 }} />,
      "Waning Crescent": <Brightness2 sx={{ color: "#95a5a6", fontSize: 28 }} />,
    };
    return phaseIcons[phase] || <Brightness2 sx={{ color: theme.textColor, fontSize: 28 }} />;
  };

  const astroData = [
    { label: "Sunrise", value: astro.sunrise, icon: <WbSunny sx={{ color: "#f39c12", fontSize: 36 }} /> },
    { label: "Sunset", value: astro.sunset, icon: <LightMode sx={{ color: "#e74c3c", fontSize: 36 }} /> },
    { label: "Moonrise", value: astro.moonrise, icon: <NightsStay sx={{ color: "#3498db", fontSize: 36 }} /> },
    { label: "Moonset", value: astro.moonset, icon: <DarkMode sx={{ color: theme.textColor, fontSize: 36 }} /> },
    { label: "Moon Phase", value: astro.moon_phase, icon: getMoonPhaseIcon(astro.moon_phase) },
    { label: "Moon Illumination", value: `${astro.moon_illumination}%`, icon: <Circle sx={{ color: "#f1c40f", fontSize: 36 }} />, showProgress: true, progressValue: astro.moon_illumination },
  ];

  return (
    <Box sx={{ width: "100%", mb: { xs: 4, md: 6 } }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mt: 4,
          color: theme.textColor,
          mb: 4,
          textAlign: "center",
          textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          fontSize: { xs: "1.75rem", sm: "2rem", md: "2.25rem" },
        }}
      >
        Astronomical Information
      </Typography>

      <Paper
        elevation={0}
        sx={{
          background: theme.cardBackground,
          borderRadius: 5,
          p: { xs: 2, sm: 3, md: 5 },
          backdropFilter: "blur(20px)",
          border: `1px solid ${theme.textColor}20`,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 2, sm: 3, md: 4 },
            justifyContent: "center",
          }}
        >
          {astroData.map((item, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                p: { xs: 2, md: 3 },
                borderRadius: 4,
                background: theme.cardBackground,
                backdropFilter: "blur(15px)",
                border: `1px solid ${theme.textColor}30`,
                textAlign: "center",
                height: 240,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-around",
                alignItems: "center",
                transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-5px) scale(1.03)",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: theme.background,
                  borderRadius: "4px 4px 0 0",
                },
              }}
            >
              <Box>{item.icon}</Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: theme.textColor }}>
                {item.label}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: theme.textColor }}>
                {item.value}
              </Typography>
              {item.showProgress && (
                <CircularProgress
                  variant="determinate"
                  value={item.progressValue}
                  size={50}
                  thickness={5}
                  sx={{ color: "#f1c40f", mt: 1 }}
                />
              )}
            </Paper>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default AstroInfo;
