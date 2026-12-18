
import Button, { type ButtonProps } from "@mui/material/Button";

function CommonButton({
  children,
  variant = "contained",
  color = "primary",
  fullWidth = true,
  sx,
  ...props
}: ButtonProps) {
  return (
    <Button
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      sx={[
        {
          minHeight: 44,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 600,
          fontSize: 15,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
          "&.Mui-disabled": {
            opacity: 0.7,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {children}
    </Button>
  );
}

export default CommonButton;
