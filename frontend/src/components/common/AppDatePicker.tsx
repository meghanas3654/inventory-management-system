
import { DatePicker } from "@mui/x-date-pickers";
import type { Dayjs } from "dayjs";

type AppDatePickerProps = {
  label: string;
  value: Dayjs | null;
  onChange: (value: Dayjs | null) => void;
  disabled?: boolean;
};

function AppDatePicker({
  label,
  value,
  onChange,
  disabled = false,
}: AppDatePickerProps) {
  return (
    <DatePicker
      label={label}
      value={value}
      onChange={onChange}
      disabled={disabled}
      slotProps={{
        textField: {
          fullWidth: true,
          size: "small",
        },
      }}
    />
  );
}

export default AppDatePicker;
