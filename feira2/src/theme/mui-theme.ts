import { createTheme } from "@mui/material/styles";

// Map basic tokens inspired by the project's Tailwind setup
const theme = createTheme({
  palette: {
    primary: {
      main: "#0ea5a1", // teal like primary
      light: "#5eead4",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#083344", // deep secondary
      contrastText: "#ffffff",
    },
    warning: {
      main: "#F6C23E",
    },
    success: {
      main: "#10B981",
    },
    background: {
      // warm light orange background to match original design
      default: "#fff7ed",
      paper: "#ffffff",
    },
    text: {
      primary: "#0f172a",
      secondary: "#6b7280",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          boxShadow: "0 6px 18px rgba(14,165,161,0.12)",
        },
      },
    },
  },
});

export default theme;
