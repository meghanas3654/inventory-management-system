
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  LinearProgress,
  Link,
  Typography,
} from "@mui/material";

import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

import AppInput from "../../components/common/AppInput";
import CommonButton from "../../components/common/commonButton";

function SignUpPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: "",
  });

  // Password requirements
  const passwordRequirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password),
    },
  ];

  const strength = passwordRequirements.filter(
    (item) => item.valid
  ).length;

  const strengthDetails = [
    { label: "", color: "transparent" },
    { label: "Weak", color: "#DC2626" },
    { label: "Fair", color: "#F59E0B" },
    { label: "Good", color: "#2563EB" },
    { label: "Strong", color: "#16A34A" },
  ];

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: "",
    };

    if (!name.trim()) {
      newErrors.name = "Full name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (strength < 4) {
      newErrors.password =
        "Please meet all password requirements";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!acceptedTerms) {
      newErrors.terms =
        "You must accept the Terms and Conditions";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFormError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      // TODO: Integrate FastAPI registration endpoint.
      // await authService.register({
      //   name,
      //   email,
      //   password,
      // });

      setFormError(
        "Registration API is not connected yet. Your input validation was successful."
      );
    } catch {
      setFormError(
        "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearError = (
    field: keyof typeof errors
  ) => {
    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setFormError("");
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Register to manage your inventory"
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
            }}
          >
            {formError}
          </Alert>
        )}

        {/* Full name */}
        <AppInput
          label="Full name"
          placeholder="Enter your full name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            clearError("name");
          }}
          error={Boolean(errors.name)}
          helperText={errors.name}
          autoComplete="name"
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

        {/* Email */}
        <AppInput
          label="Email address"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearError("email");
          }}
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
        <Box>
          <PasswordField
            label="Password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              clearError("password");
            }}
            error={Boolean(errors.password)}
            helperText={errors.password}
            autoComplete="new-password"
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

          {/* Password strength */}
          {password && (
            <Box
              sx={{
                mt: 1.5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 0.75,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "text.secondary",
                  }}
                >
                  Password strength
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: strengthDetails[strength].color,
                  }}
                >
                  {strengthDetails[strength].label}
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={(strength / 4) * 100}
                sx={{
                  height: 6,
                  borderRadius: 5,
                  backgroundColor: "action.hover",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor:
                      strengthDetails[strength].color,
                    borderRadius: 5,
                  },
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                  mt: 1.5,
                }}
              >
                {passwordRequirements.map((requirement) => (
                  <Typography
                    key={requirement.label}
                    sx={{
                      fontSize: 11,
                      color: requirement.valid
                        ? "success.main"
                        : "text.secondary",
                    }}
                  >
                    {requirement.valid ? "✓" : "○"}{" "}
                    {requirement.label}
                  </Typography>
                ))}
              </Box>
            </Box>
          )}
        </Box>

        {/* Confirm password */}
        <PasswordField
          label="Confirm password"
          value={confirmPassword}
          onChange={(value) => {
            setConfirmPassword(value);
            clearError("confirmPassword");
          }}
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword}
          autoComplete="new-password"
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

        {/* Terms and conditions */}
        <Box>
          <FormControlLabel
            control={
              <Checkbox
                checked={acceptedTerms}
                onChange={(event) => {
                  setAcceptedTerms(event.target.checked);
                  clearError("terms");
                }}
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
            label={
              <Typography
                sx={{
                  fontSize: 12,
                  color: "text.secondary",
                  lineHeight: 1.6,
                }}
              >
                I agree to the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  underline="hover"
                  sx={{ fontWeight: 600 }}
                >
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  underline="hover"
                  sx={{ fontWeight: 600 }}
                >
                  Privacy Policy
                </Link>
                .
              </Typography>
            }
            sx={{
              alignItems: "flex-start",
              mx: 0,
            }}
          />

          {errors.terms && (
            <Typography
              sx={{
                color: "error.main",
                fontSize: 12,
                mt: 0.5,
                ml: 1.5,
              }}
            >
              {errors.terms}
            </Typography>
          )}
        </Box>

        {/* Create account */}
        <CommonButton
          type="submit"
          disabled={loading}
          sx={{
            minHeight: 48,
            mt: 0.5,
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
              Creating account...
            </Box>
          ) : (
            "Create Account"
          )}
        </CommonButton>

        {/* Sign In navigation */}
        <Typography
          sx={{
            textAlign: "center",
            mt: 1,
            fontSize: 13,
            color: "text.secondary",
          }}
        >
          Already have an account?{" "}
          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={() => navigate("/sign-in")}
            sx={{
              fontWeight: 600,
              color: "primary.main",
              cursor: "pointer",
            }}
          >
            Sign In
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}

export default SignUpPage;
