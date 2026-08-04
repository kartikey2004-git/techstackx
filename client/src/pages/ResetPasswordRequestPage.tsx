import { useState } from "react";
import * as Yup from "yup";
import { AuthLayout, Error } from "../components";
import { attemptSendResetPasswordLink } from "../store/thunks/auth";
import { useServerError } from "src/hooks/useServerError";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ResetPasswordRequestFormValues = {
  email: string;
};

export default function ResetPasswordRequestPage() {
  const navigate = useNavigate();
  const { serverError, handleServerError } = useServerError();
  const [isSubmited, setIsSubmited] = useState(false);

  const initialValues: ResetPasswordRequestFormValues = {
    email: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().min(5).max(255).email().required("Required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordRequestFormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (values: ResetPasswordRequestFormValues) => {
    const email = values.email;
    attemptSendResetPasswordLink(email, navigate)
      .then(() => {
        setIsSubmited(true);
      })
      .catch(handleServerError);
  };

  return (
    <AuthLayout>
      {isSubmited ? (
        <div className='w-full max-w-sm'>
          <Card>
            <CardContent>
              <p>
                A reset link has been sent to your email.{" "}
                <b>You have 12 hours to reset your password.</b> It can take up to 15 min to receive
                our email.
              </p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className='w-full max-w-sm'>
          <Card>
            <CardHeader>
              <CardTitle>Reset password</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='mb-4 text-sm text-muted-foreground'>
                We will send you a reset link on the following email :
              </p>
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

                  <Button type='submit'>Send reset link</Button>
                  {serverError && <Error>{serverError}</Error>}
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </AuthLayout>
  );
}
