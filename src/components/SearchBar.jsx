import React from "react";
import { 
  Stack, 
  TextField, 
  Button, 
  Autocomplete, 
  InputAdornment,
  Box 
} from "@mui/material";
import { Search, LocationOn } from "@mui/icons-material";

// Enhanced cities list with more international options
const citiesList = [
  "Islamabad",
  "Rawalpindi", 
  "Karachi",
  "Lahore",
  "Multan",
  "Peshawar",
  "Quetta",
  "Faisalabad",
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Dubai",
  "Sydney",
  "Singapore",
  "Mumbai",
  "Bangkok",
  "Istanbul",
];

function SearchBar({ city, setCity, handleSearch, theme }) {
  return (
    <Box
      sx={{
   
        borderRadius: 4,
        p: { xs: 2, sm: 3 },
        backdropFilter: "blur(20px)",
        border: `1px solid rgba(255,255,255,0.2)`,
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
       
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 3 }}
        sx={{ width: "100%" }}
      >
        <Autocomplete
          freeSolo
          options={citiesList}
          value={city}
          onInputChange={(event, newValue) => setCity(newValue)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          sx={{ 
            flex: 1,
            
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search City"
              variant="standard"
              fullWidth
              slotProps={{
                input: {
                  ...params.InputProps,
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: theme.textColor }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiInputLabel-root": {
                  color: theme.textColor,
                  fontWeight: 500,
                  opacity: 0.7,
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: theme.textColor,
                  opacity: 1,
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: `2px solid ${theme.textColor}33`, // 33 is 20% opacity in hex
                },
                "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                  border: `2px solid ${theme.textColor}66`, // 66 is 40% opacity in hex
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: `2px solid ${theme.textColor}`,
                },
                "& .MuiInputBase-input": {
                  color: theme.textColor,
                },
              }}
            />
          )}
        />
        
        <Button
          variant="contained"
          onClick={handleSearch}
          startIcon={<Search />}
          sx={{
            minWidth: { xs: "100%", sm: 140 },
            height: 56,
            borderRadius: 3,
            background: theme.background,
            color: theme.textColor,
            boxShadow: `0 6px 20px ${theme.textColor}70`, // 66 is 40% opacity
            fontWeight: 600,
            fontSize: "1rem",
            textTransform: "none",
            transition: "all 0.3s ease",
            "&:hover": {
              background: theme.background.replace(/(\d+\.?\d*)\)/, (match, opacity) => `${parseFloat(opacity) * 0.9})`),
              boxShadow: `0 8px 25px ${theme.textColor}99`, // 99 is 60% opacity
             
            },
            "&:active": {
              transform: "translateY(0px)",
            },
          }}
        >
          Search
        </Button>
      </Stack>
    </Box>
  );
}

export default SearchBar;