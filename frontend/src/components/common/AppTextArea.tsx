
import { TextField } from "@mui/material";

type AppTextAreaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: boolean;
  helperText?: string;
  placeholder?: string;
};

function AppTextArea({
  label,
  value,
  onChange,
  rows = 4,
  error = false,
  helperText,
  placeholder,
}: AppTextAreaProps) {
  return (
    <TextField
      fullWidth
      multiline
      minRows={rows}
      size="small"
      label={label}
      value={value}
      placeholder={placeholder}
      error={error}
      helperText={helperText}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default AppTextArea;
