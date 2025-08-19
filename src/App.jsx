import React, { useState, useEffect, Component } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Container,
  Fade,
  Slide,
  useTheme as useMuiTheme
} from "@mui/material";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import AstroInfo from "./components/Astroinfo";


const API_KEY = import.meta.env.API_KEY;

// Error Boundary Component
class ErrorBoundary extends Component {
  state = { hasError: false, errorMessage: "" };

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Alert severity="error">
            Something went wrong: {this.state.errorMessage}. Please try again later.
          </Alert>
        </Box>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [city, setCity] = useState("Pakistan");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const muiTheme = useMuiTheme();

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  const fetchWeather = async (location) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
          location
        )}&days=7&aqi=no&alerts=no`
      );
      const data = await res.json();

      if (data.error) {
        setError(data.error.message);
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch {
      setError("Failed to fetch weather data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  // Determine theme based on weather condition
  const getWeatherTheme = () => {
    const defaultTheme = {
      background: "linear-gradient(135deg, #121212 0%, #1e1e1e 100%)",
      textColor: "#ffffff",
      cardBackground: "rgba(0,0,0,0.5)",
      pattern: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ... /></svg>')`,
    };

    if (!weather || !weather.current || !weather.current.condition) {
      return defaultTheme;
    }

    const condition = weather.current.condition.text?.toLowerCase() || "";
    const isDay = weather.current.is_day;

    const themes = {
      sunny: {
        background: isDay
          ? "linear-gradient(135deg, #FFD54F 0%, #FF7043 100%)"
          : "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
        textColor: isDay ? "#212121" : "#f0f0f0",
        cardBackground: isDay ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.6)",
      },
      rain: {
        background: "linear-gradient(135deg, #1565c0 0%, #26c6da 100%)",
        textColor: "#ffffff",
        cardBackground: "rgba(0,0,0,0.6)",
      },
      cloudy: {
        background: "linear-gradient(135deg, #37474f 0%, #263238 100%)",
        textColor: "#ffffff",
        cardBackground: "rgba(0,0,0,0.6)",
      },
      snow: {
        background: "linear-gradient(135deg, #90caf9 0%, #e1f5fe 100%)",
        textColor: "#212121",
        cardBackground: "rgba(0,0,0,0.5)",
      },
    };

    if (condition.includes("sunny") || condition.includes("clear"))
      return themes.sunny;
    if (condition.includes("rain") || condition.includes("shower"))
      return themes.rain;
    if (condition.includes("cloud") || condition.includes("overcast"))
      return themes.cloudy;
    if (condition.includes("snow") || condition.includes("sleet"))
      return themes.snow;

    return defaultTheme;
  };

  const theme = getWeatherTheme();

  return (
  <ErrorBoundary>
    <Box
      sx={{
        minHeight: "100vh",
        background: theme.background,
        position: "relative",
        overflow: "hidden",
        transition: "background 1s ease-in-out",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: theme.pattern,
          opacity: 0.3,
        },
      }}
    >
      <Container
        maxWidth="lg"
        disableGutters
        sx={{
          position: "relative",
          zIndex: 1,
          py: 6,
          px: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Header */}
        <Fade in timeout={800}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: muiTheme.palette.getContrastText(theme.cardBackground),
              textShadow: `0 2px 10px rgba(0,0,0,0.3)`,
              textAlign: "center",
            }}
          >
            Weather Forecast
          </Typography>
        </Fade>

        {/* Search Section */}
        <Slide direction="up" in timeout={1000}>
          <Box sx={{ width: "100%", maxWidth: "600px" }}>
            <SearchBar
              city={city}
              setCity={setCity}
              handleSearch={handleSearch}
              theme={theme}
            />
          </Box>
        </Slide>

        {/* Loading */}
        {loading && (
          <Fade in>
            <Box sx={{ textAlign: "center", py: 6 }}>
              <CircularProgress
                size={60}
                sx={{
                  color: muiTheme.palette.getContrastText(theme.cardBackground),
                  mb: 3,
                }}
              />
              <Typography
                sx={{
                  color: muiTheme.palette.getContrastText(theme.cardBackground),
                }}
              >
                Fetching weather data...
              </Typography>
            </Box>
          </Fade>
        )}

        {/* Error */}
        {error && (
          <Fade in>
            <Alert severity="error">{error}</Alert>
          </Fade>
        )}

        {/* Weather */}
        {weather && (
          <Fade in timeout={1200}>
            <Box
              sx={{
                width: "100%",
                maxWidth: "1200px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  textAlign: "center",
                  p: 3,
                  background: theme.cardBackground,
                  borderRadius: 4,
                  width: "100%",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: muiTheme.palette.getContrastText(theme.cardBackground),
                  }}
                >
                  {weather.location.name}, {weather.location.country}
                </Typography>
              </Box>

              <CurrentWeather weather={weather} theme={theme} />
              <Forecast forecast={weather.forecast.forecastday} theme={theme} />
              <AstroInfo astro={weather.forecast.forecastday[0]?.astro} theme={theme} />
            </Box>
          </Fade>
        )}
      </Container>
    </Box>
  </ErrorBoundary>
);

}

export default App;
