import { useState,type FormEvent} from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Link,
  Typography,
} from "@mui/material";

import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

import AppInput from "../../components/common/AppInput";
import CommonButton from "../../components/common/commonButton";

function SignInPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFormError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      // TODO: Integrate FastAPI login endpoint.
      // await authService.login({ email, password, rememberMe });

      setFormError(
        "Authentication API is not connected yet. Your input validation was successful."
      );
    } catch {
      setFormError(
        "Unable to sign in. Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = (
    value: string
  ) => {
    setEmail(value);
    setFormError("");

    setErrors((previous) => ({
      ...previous,
      email: "",
    }));
  };

  const handlePasswordChange = (
    value: string
  ) => {
    setPassword(value);
    setFormError("");

    setErrors((previous) => ({
      ...previous,
      password: "",
    }));
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your inventory management account"
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          gap: 2,
        }}
      >
        {formError && (
          <Alert
            severity="info"
            onClose={() => setFormError("")}
            sx={{
              borderRadius: 2,
              fontSize: 13,
              alignItems: "center",
            }}
          >
            {formError}
          </Alert>
        )}

        {/* Email */}
        <AppInput
          label="Email address"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(event) =>
            handleEmailChange(event.target.value)
          }
          error={Boolean(errors.email)}
          helperText={errors.email}
          autoComplete="email"
          required
          disabled={loading}
          sx={{
            "& .MuiOutlinedInput-root": {
              minHeight: 48,
              borderRadius: 2,
            },
            "& .MuiFormHelperText-root": {
              mx: 0,
            },
          }}
        />

        {/* Password */}
        <PasswordField
          label="Password"
          value={password}
          onChange={handlePasswordChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
          autoComplete="current-password"
          sx={{
            "& .MuiOutlinedInput-root": {
              minHeight: 48,
              borderRadius: 2,
            },
            "& .MuiFormHelperText-root": {
              mx: 0,
            },
          }}
        />

        {/* Remember me and Forgot password */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mt: -0.5,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                disabled={loading}
                size="small"
                sx={{
                  color: "text.secondary",
                  "&.Mui-checked": {
                    color: "primary.main",
                  },
                }}
              />
            }
            label="Remember me"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: 13,
                color: "text.secondary",
              },
            }}
          />

          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={() => navigate("/forgot-password")}
            sx={{
              fontSize: 13,
              fontWeight: 500,
              color: "primary.main",
              cursor: "pointer",
            }}
          >
            Forgot password?
          </Link>
        </Box>

        {/* Sign In button */}
        <CommonButton
          type="submit"
          disabled={loading}
          sx={{
            minHeight: 48,
            mt: 1,
            borderRadius: 2,
            fontWeight: 700,
            fontSize: 15,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "primary.dark",
            },
          }}
        >
          {loading ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <CircularProgress
                size={18}
                color="inherit"
              />
              Signing in...
            </Box>
          ) : (
            "Sign In"
          )}
        </CommonButton>

        {/* Sign Up navigation */}
        <Typography
          sx={{
            textAlign: "center",
            mt: 1,
            fontSize: 13,
            color: "text.secondary",
          }}
        >
          Don't have an account?{" "}
          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={() => navigate("/sign-up")}
            sx={{
              fontWeight: 600,
              color: "primary.main",
              cursor: "pointer",
            }}
          >
            Sign Up
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}

export default SignInPage;
