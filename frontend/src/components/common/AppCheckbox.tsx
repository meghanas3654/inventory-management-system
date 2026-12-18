
import {
  Checkbox,
  FormControlLabel,
} from "@mui/material";

type AppCheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

function AppCheckbox({
  label,
  checked,
  onChange,
  disabled = false,
}: AppCheckboxProps) {
  return (
    <FormControlLabel
      label={label}
      control={
        <Checkbox
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
      }
    />
  );
}

export default AppCheckbox;
