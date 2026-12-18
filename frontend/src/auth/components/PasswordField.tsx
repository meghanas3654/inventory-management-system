
import { useState } from "react";
import {
  IconButton,
  InputAdornment,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import {AppInput as InputField} from "../../components/common";

import type { SxProps, Theme } from "@mui/material/styles";

type PasswordFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
  autoComplete?: string;
  sx?: SxProps<Theme>;
};

function PasswordField({
  label,
  value,
  onChange,
  error,
  helperText,
  autoComplete,
  sx,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <InputField
      label={label}
      type={visible ? "text" : "password"}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      helperText={helperText}
      autoComplete={autoComplete}
      sx={sx}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setVisible((prev) => !prev)}
                edge="end"
                aria-label={visible ? "Hide password" : "Show password"}
                sx={{
                  color: "text.secondary",
                }}
              >
                {visible ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}

export default PasswordField;
