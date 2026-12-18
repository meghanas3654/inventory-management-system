
import { Box, Paper, Typography } from "@mui/material";
import type { ReactNode } from "react";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F5F7FB",
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 460,
          p: { xs: 3, sm: 5 },
          border: "1px solid #E5E7EB",
          borderRadius: 3,
        }}
      >
        <Typography
          sx={{variant:"h5",
          fontWeight:700,
          textAlign:"center",
          mb:1}}
        >
          InventoryPro
        </Typography>

        <Typography sx={{ variant:"h5",
          fontWeight:700,
          textAlign:"center",
          mt:4}}
         
        >
          {title}
        </Typography>

        <Typography
        sx={{
          color:"text.secondary",
          textAlign:"center",
          mt:1,
          mb:4,
          fontSize:14
          }}
        >
          {subtitle}
          
        </Typography>

        {children}
      </Paper>
    </Box>
  );
}

export default AuthLayout;
