import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { Error } from "../components";
import {
  attemptRegister,
  attemptResendConfirmation,
  attemptResetRegister,
} from "../store/thunks/auth";
import { User } from "src/store/actions/user";
import { useAppDispatch } from "src/store/hooks";
import { useServerError } from "src/hooks/useServerError";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type RegisterFormValues = User;

enum RegisterFormStep {
  Register,
  Resend,
  Reset,
}

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { serverError, handleServerError } = useServerError();
  const [email, setEmail] = useState<string | null>(null);
  const [registerStep, setRegisterStep] = useState<RegisterFormStep>(RegisterFormStep.Register);

  const initialValues: RegisterFormValues = {
    email: "",
    username: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().min(5).max(255).email().required("Required"),
    username: Yup.string().min(3).max(50).required("Required"),
    password: Yup.string().min(5).max(255).required("Required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (values: RegisterFormValues) => {
    dispatch(attemptRegister(values))
      .then(() => {
        setEmail(values.email);
        setRegisterStep(RegisterFormStep.Resend);
      })
      .catch(handleServerError);
  };

  const handleResendEmail = () => {
    if (!email) return;

    dispatch(attemptResendConfirmation(email, navigate))
      .then(() => {
        setRegisterStep(RegisterFormStep.Reset);
      })
      .catch(handleServerError);
  };

  const handleResetRegister = () => {
    if (!email) return;

    dispatch(attemptResetRegister(email, navigate))
      .then(() => {
        setRegisterStep(RegisterFormStep.Register);
      })
      .catch(handleServerError);
  };

  function renderSwitch() {
    switch (registerStep) {
      case RegisterFormStep.Register:
        return (
          <div className='mx-auto mt-8 w-full max-w-sm'>
            <Card>
              <CardHeader>
                <CardTitle>Sign up</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <FieldGroup>
                    <Field data-invalid={!!errors.email}>
                      <FieldLabel htmlFor='email'>Email</FieldLabel>
                      <Input
                        {...register("email")}
                        id='email'
                        type='email'
                        placeholder='Email'
                        aria-invalid={!!errors.email}
                      />
                      <FieldError errors={errors.email ? [errors.email] : undefined} />
                    </Field>
                    <Field data-invalid={!!errors.username}>
                      <FieldLabel htmlFor='username'>Username</FieldLabel>
                      <Input
                        {...register("username")}
                        id='username'
                        type='text'
                        placeholder='Username'
                        aria-invalid={!!errors.username}
                      />
                      <FieldError errors={errors.username ? [errors.username] : undefined} />
                    </Field>
                    <Field data-invalid={!!errors.password}>
                      <FieldLabel htmlFor='password'>Password</FieldLabel>
                      <Input
                        {...register("password")}
                        id='password'
                        type='password'
                        placeholder='Password'
                        aria-invalid={!!errors.password}
                      />
                      <FieldError errors={errors.password ? [errors.password] : undefined} />
                    </Field>

                    <Button type='submit'>Signup</Button>
                    {serverError && <Error>{serverError}</Error>}
                  </FieldGroup>
                </form>
              </CardContent>
            </Card>
          </div>
        );

      case RegisterFormStep.Resend:
        return (
          <div className='mx-auto mt-8 w-full max-w-sm'>
            <Card>
              <CardContent className='flex flex-col gap-4'>
                <p>A verification email has been sent.</p>
                <p>Check you mailbox : {email}.</p>
                <p>
                  You have 12 hours to activate your account. It can take up to 15 min to receive
                  our email.
                </p>

                <Button variant='outline' onClick={handleResendEmail}>
                  Did not receive the email? Click here to send again.
                </Button>
                {serverError && <Error>{serverError}</Error>}
              </CardContent>
            </Card>
          </div>
        );

      case RegisterFormStep.Reset:
        return (
          <div className='mx-auto mt-8 w-full max-w-sm'>
            <Card>
              <CardContent className='flex flex-col gap-4'>
                <p>Still not received an email? </p>
                <p>Try to register again. You may have given the wrong email. </p>
                <p>If you want to be able to use the same username, reset the registration :</p>

                <Button variant='outline' onClick={handleResetRegister}>
                  Click here to reset the registration
                </Button>
                {serverError && <Error>{serverError}</Error>}
              </CardContent>
            </Card>
          </div>
        );
      default:
        return <Navigate to='/home' replace />;
    }
  }

  return <>{renderSwitch()}</>;
}
