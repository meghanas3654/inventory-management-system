
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Sidebar />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Header />

        <Box component="main" sx={{ p: 3 }}>
          Dashboard content will appear here.
        </Box>
      </Box>
    </Box>
  );
}

export default MainLayout;
