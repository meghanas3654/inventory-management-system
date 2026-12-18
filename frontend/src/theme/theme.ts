
import { createTheme } from "@mui/material/styles";
import palette from "./palette";

const theme = createTheme({
  palette: {
    ...palette,
    mode: "light",
  },

  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },

    MuiTextField: {
      defaultProps: {
        size: "small",
        fullWidth: true,
      },
    },
  },
});

export default theme;
