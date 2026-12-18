
import { useState } from "react";

import {
  AppBar,
  Toolbar,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Typography,
  Badge,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";

import {
  Search,
  NotificationsOutlined,
  KeyboardArrowDown,
  Person,
  SettingsOutlined,
  Logout,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

function Header() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const navigate = useNavigate();

  const isMenuOpen = Boolean(anchorEl);

  const handleProfileClick = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();

    // Logout API integration will be added later.
    navigate("/sign-in");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px !important",
          px: { xs: 2, md: 3 },
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Page title */}
        <Typography
          variant="h6" sx={{fontWeight: 600, color: "text.primary"}}
        >
          Dashboard
        </Typography>

        {/* Header actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, md: 2 },
          }}
        >
          {/* Search */}
          <TextField
            placeholder="Search..."
            size="small"
            sx={{
              width: { xs: 140, sm: 220, md: 280 },

              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#F8FAFC",
              },
            }}
            slotProps={{
                input:{
              startAdornment: (
                <InputAdornment position="start">
                  <Search
                    fontSize="small"
                    color="action"
                  />
                </InputAdornment>
              ),
            }
            }}
          />

          <IconButton
            aria-label="Notifications"
            sx={{ color: "text.secondary" }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsOutlined />
            </Badge>
          </IconButton>

          {/* Profile */}
          <Box
            onClick={handleProfileClick}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              borderRadius: 2,
              p: 0.5,
              "&:hover": {
                backgroundColor: "#F5F7FB",
              },
            }}
          >
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: "primary.main",
                fontSize: 14,
              }}
            >
              U
            </Avatar>

            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography sx={{fontSize:13, fontWeight:600}}>
                User
              </Typography>

              <Typography
              sx={{fontSize:11,
                color:"text.secondary"}}
                
              >
                Administrator
              </Typography>
            </Box>

            <KeyboardArrowDown fontSize="small" />
          </Box>

          {/* Profile menu */}
          <Menu
            anchorEl={anchorEl}
            open={isMenuOpen}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleMenuClose}>
              <Person sx={{ mr: 1.5 }} />
              My Profile
            </MenuItem>

            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/settings");
              }}
            >
              <SettingsOutlined sx={{ mr: 1.5 }} />
              Settings
            </MenuItem>

            <Divider />

            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1.5 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
