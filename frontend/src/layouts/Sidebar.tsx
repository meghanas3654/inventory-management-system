
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";

import {
  DashboardOutlined,
  Inventory2Outlined,
  ShoppingCartOutlined,
  LocalShippingOutlined,
  BarChartOutlined,
  SettingsOutlined,
  Help,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";

const DRAWER_WIDTH = 250;

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardOutlined />,
  },
  {
    label: "Inventory",
    path: "/inventory",
    icon: <Inventory2Outlined />,
  },
  {
    label: "Orders",
    path: "/orders",
    icon: <ShoppingCartOutlined />,
  },
  {
    label: "Shipments",
    path: "/shipments",
    icon: <LocalShippingOutlined />,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: <BarChartOutlined />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <SettingsOutlined />,
  },
  {
    label: "Support",
    path: "/support",
    icon: <Help />,
  },
];

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          borderRight: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          px: 3,
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            bgcolor: "primary.main",
            borderRadius: 2,
          }}
        >
          I
        </Avatar>

        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
          InventoryPro
        </Typography>
      </Box>

      <Divider />

      {/* Navigation */}
      <Box sx={{ px: 2, py: 2, flex: 1 }}>
        <List disablePadding>
          {navigationItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path !== "/dashboard" &&
                location.pathname.startsWith(`${item.path}/`));

            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                selected={isActive}
                sx={{
                  mb: 0.8,
                  borderRadius: 2,
                  minHeight: 44,
                  color: isActive ? "primary.main" : "#64748B",

                  "&.Mui-selected": {
                    backgroundColor: "#EAF3FF",
                    color: "primary.main",
                  },

                  "&.Mui-selected:hover": {
                    backgroundColor: "#DFECFF",
                  },

                  "&:hover": {
                    backgroundColor: "#F5F7FB",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 38,
                    color: "inherit",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      {/* Logged-in user */}
      <Divider />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: 2,
        }}
      >
        <Avatar sx={{ width: 34, height: 34 }}>
          U
        </Avatar>

        <Box>
          <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
            User
          </Typography>

          <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
            Administrator
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}

export default Sidebar;
