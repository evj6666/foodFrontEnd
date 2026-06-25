import { Controller } from "react-hook-form";
import {
  InputAdornment,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { StyledInput, GridItem } from "./Common.Styled";

const FormInput = ({
  control,
  name,
  label,
  placeholder,
  type = "text",
  rules,
  icon: StartIcon,
  span = 2,                
  showToggle = false,
  showPassword,
  setShowPassword,
  disabled = false,
  inputSize = "medium",
}) => {
  return (
    <GridItem span={span}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState }) => {
          const { error } = fieldState;

          return (
            <StyledInput
              {...field}
              fullWidth
              label={label}
              placeholder={placeholder}
              type={showToggle && showPassword ? "text" : type}
              disabled={disabled}
              error={!!error}
              inputSize={inputSize}
              helperText={error?.message}
              InputProps={{
                startAdornment: StartIcon && (
                  <InputAdornment position="start">
                    <StartIcon size={18} />
                  </InputAdornment>
                ),
                endAdornment: showToggle && (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                    >
                      {showPassword ? (
                        <VisibilityOffIcon  size={18} />
                      ) : (
                        <VisibilityIcon size={18} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          );
        }}
      />
    </GridItem>
  );
};

export default FormInput;
