import React from "react";
import {
  Card,
  CardMedia,
  Typography,
  Box,
  Chip,
  LinearProgress,
  Paper,
} from "@mui/material";
import {
  Thermostat,
  WaterDrop,
  AcUnit,
  WbSunny,
} from "@mui/icons-material";

function Forecast({ forecast, theme }) {
  const getUVColor = (uvIndex) => {
    if (uvIndex <= 2) return "#4CAF50";
    if (uvIndex <= 5) return "#FF9800";
    if (uvIndex <= 7) return "#F44336";
    if (uvIndex <= 10) return "#9C27B0";
    return "#E91E63";
  };

  const getRainColor = (chance) => {
    if (chance <= 20) return "#4CAF50";
    if (chance <= 50) return "#FF9800";
    return "#2196F3";
  };

  return (
    <Box sx={{ width: "100%", mb: { xs: 4, md: 6 } }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: theme.textColor,
          mb: 4,
          textAlign: "center",
          textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          fontSize: { xs: "1.75rem", sm: "2rem", md: "2.25rem" },
        }}
      >
        {forecast.length}-Day Forecast
      </Typography>

      <Paper
        elevation={0}
        sx={{
          background: theme.cardBackground,
          borderRadius: 5,
          p: { xs: 2, sm: 3, md: 4 },
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: { xs: 2, sm: 3 },
            overflowX: "auto",
            overflowY: "hidden",
            pb: 2,
            "&::-webkit-scrollbar": { height: 8 },
            "&::-webkit-scrollbar-track": { background: "rgba(255,255,255,0.1)", borderRadius: 4 },
            "&::-webkit-scrollbar-thumb": {
              background: "rgba(255,255,255,0.3)",
              borderRadius: 4,
              "&:hover": { background: "rgba(255,255,255,0.5)" },
            },
          }}
        >
          {forecast.map((day, index) => (
            <Card
              key={day.date}
              sx={{
                flex: "0 0 auto",
                width: { xs: 160, sm: 180, md: 200 },
                background: index === 0 ? theme.cardBackground : theme.cardBackground,
                backdropFilter: "blur(15px)",
                borderRadius: 4,
                border: index === 0
                  ? `2px solid ${theme.textColor}33` // Use theme.textColor with opacity
                  : "1px solid rgba(255,255,255,0.3)",
                boxShadow: index === 0
                  ? `0 15px 45px ${theme.textColor}20`
                  : "0 10px 30px rgba(0,0,0,0.1)",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                
              
              }}
            >
              <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                {/* Date */}
                <Box sx={{ mb: 2, textAlign: "center" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      color: index === 0 ? theme.textColor : theme.textColor,
                      fontSize: { xs: "0.9rem", md: "1rem" },
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    {index === 0 ? "Today" : new Date(day.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                  </Typography>
                </Box>

                {/* Weather Icon */}
                <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      background: theme.cardBackground,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `2px solid ${theme.textColor}20`,
                      transition: "all 0.3s ease",
                      "&:hover": { transform: "rotate(5deg) scale(1.1)" },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={day.day.condition.icon.startsWith("http") ? day.day.condition.icon : `https:${day.day.condition.icon}`}
                      alt={day.day.condition.text}
                      sx={{ width: 50, height: 50, filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.1))" }}
                    />
                  </Box>
                </Box>

                {/* Condition */}
                <Typography
                  variant="body2"
                  sx={{
                    mb: 2,
                    fontWeight: 600,
                    color: theme.textColor,
                    textAlign: "center",
                    fontSize: { xs: "0.8rem", md: "0.875rem" },
                    minHeight: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {day.day.condition.text}
                </Typography>

                {/* Temp Range */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                    p: 1.5,
                    borderRadius: 3,
                    background: theme.cardBackground,
                    border: `1px solid ${theme.textColor}15`,
                  }}
                >
                  <Box sx={{ textAlign: "center" }}>
                    <Thermostat sx={{ color: "#ff6b6b", fontSize: 16, mb: 0.5 }} />
                    <Typography variant="caption" sx={{ display: "block", color: theme.textColor, opacity: 0.7, fontSize: "0.7rem" }}>
                      MAX
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: theme.textColor, fontSize: "1rem" }}>
                      {day.day.maxtemp_c}°
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: "center" }}>
                    <Thermostat sx={{ color: "#45b7d1", fontSize: 16, mb: 0.5 }} />
                    <Typography variant="caption" sx={{ display: "block", color: theme.textColor, opacity: 0.7, fontSize: "0.7rem" }}>
                      MIN
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: theme.textColor, fontSize: "1rem" }}>
                      {day.day.mintemp_c}°
                    </Typography>
                  </Box>
                </Box>

                {/* Rain */}
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <WaterDrop sx={{ color: getRainColor(day.day.daily_chance_of_rain), fontSize: 16 }} />
                      <Typography variant="caption" sx={{ color: theme.textColor, opacity: 0.7, fontSize: "0.7rem" }}>
                        Rain
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: theme.textColor }}>
                      {day.day.daily_chance_of_rain}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={day.day.daily_chance_of_rain}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: "rgba(0,0,0,0.1)",
                      "& .MuiLinearProgress-bar": { bgcolor: getRainColor(day.day.daily_chance_of_rain), borderRadius: 3 },
                    }}
                  />
                </Box>

                {/* Snow */}
                {day.day.daily_chance_of_snow > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <AcUnit sx={{ color: "#74b9ff", fontSize: 16 }} />
                        <Typography variant="caption" sx={{ color: theme.textColor, opacity: 0.7, fontSize: "0.7rem" }}>
                          Snow
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: theme.textColor }}>
                        {day.day.daily_chance_of_snow}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={day.day.daily_chance_of_snow}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: "rgba(0,0,0,0.1)",
                        "& .MuiLinearProgress-bar": { bgcolor: "#74b9ff", borderRadius: 3 },
                      }}
                    />
                  </Box>
                )}

                {/* UV Index */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 1,
                    borderRadius: 2,
                    background: theme.cardBackground,
                    border: `1px solid ${theme.textColor}30`,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <WbSunny sx={{ color: getUVColor(day.day.uv), fontSize: 18 }} />
                    <Typography variant="caption" sx={{ color: theme.textColor, opacity: 0.7, fontSize: "0.7rem" }}>
                      UV Index
                    </Typography>
                  </Box>
                  <Chip
                    label={day.day.uv}
                    size="small"
                    sx={{ bgcolor: getUVColor(day.day.uv), color: "white", fontWeight: 600, fontSize: "0.75rem" }}
                  />
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default Forecast;