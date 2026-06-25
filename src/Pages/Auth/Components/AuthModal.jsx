import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CloseIcon from "@mui/icons-material/Close";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

import {
  ModalContainer,
  Title,
  Button,
  FooterText,
  SwitchText,
  Overlay,
} from "./AuthModal.Styled";

import { loginSchema, signupSchema } from "../../../Constants/SchemaConstant";
import FormInput from "../../../Common/FormInput";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

export default function AuthModal({ open, onClose }) {
  const [isSignup, setIsSignup] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const registerApi = useApi();
  const loginApi = useApi();

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(isSignup ? signupSchema : loginSchema),
  });

  if (!open) return null;

const onSubmit = async (data) => {
    const response = await (
      isSignup
        ? registerApi.request({
            url: API_PATHS.AUTH.REGISTER,
            method: "POST",
            body: data,
            successMessage: "Account created successfully",
          })
        : loginApi.request({
            url: API_PATHS.AUTH.LOGIN,
            method: "POST",
            body: data,
            successMessage: "Login successful",
          })
    );

    if (response?.success) {
      localStorage.setItem(
        "token",
        response.data.token
      );

      onClose();
    }
};

  return (
    <Overlay>
      <ModalContainer>

        <CloseIcon
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, cursor: "pointer" }}
        />

        <Title variant="h6">
          {isSignup ? "Sign Up" : "Sign In"}
        </Title>

        <form onSubmit={handleSubmit(onSubmit)}>

          {isSignup && (
              <FormInput
                control={control}
                name="name"
                label="Name"
                placeholder="Enter your name"
                icon={PersonOutlineIcon}
              />
          )}

            <FormInput
              control={control}
              name="email"
              label="Email"
              placeholder="Enter your email"
              icon={MailOutlineIcon}
            />

            <FormInput
              control={control}
              name="password"
              label="Password"
              placeholder="Enter your password"
              icon={LockOutlinedIcon}
              type="password"
              showToggle
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />

          <Button type="submit">
            {isSignup ? "Create account" : "Login"}
          </Button>

        </form>

        <FooterText>
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <SwitchText onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? " Login" : " Sign up"}
          </SwitchText>
        </FooterText>

      </ModalContainer>
    </Overlay>
  );
}