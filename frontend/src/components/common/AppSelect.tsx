
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
} from "@mui/material";

type SelectOption = {
  label: string;
  value: string;
};

type AppSelectProps = {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
};

function AppSelect({
  label,
  value,
  options,
  onChange,
  error = false,
  helperText,
  disabled = false,
}: AppSelectProps) {
  return (
    <FormControl fullWidth size="small" error={error} disabled={disabled}>
      <InputLabel>{label}</InputLabel>

      <Select
        value={value}
        label={label}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>

      {helperText && (
        <FormHelperText>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}

export default AppSelect;
