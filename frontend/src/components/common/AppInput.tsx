
import TextField, { type TextFieldProps } from "@mui/material/TextField";

type InputFieldProps = TextFieldProps;

function AppInput({
  fullWidth = true,
  size = "medium",
  variant = "outlined",
  sx,
  ...props
}: InputFieldProps) {
  return (
    <TextField
      fullWidth={fullWidth}
      size={size}
      variant={variant}
      sx={[
        {
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            backgroundColor: "background.paper",
          },
          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderWidth: 2,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export default AppInput;
