import { Navigate, useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { AuthLayout, Error } from "../components";
import { attemptResetPassword } from "../store/thunks/auth";
import { useServerError } from "src/hooks/useServerError";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ResetPasswordFormValues = {
  password: string;
};

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const { token } = useParams<{ token: string }>();
  const { serverError, handleServerError } = useServerError();

  const initialValues: ResetPasswordFormValues = {
    password: "",
  };

  const validationSchema = Yup.object({
    password: Yup.string().min(5).max(255).required("Required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  if (!token) {
    return <Navigate to='/home' replace />;
  }

  const onSubmit = (values: ResetPasswordFormValues) => {
    const password = values.password;
    attemptResetPassword(password, token, navigate).catch(handleServerError);
  };

  return (
    <AuthLayout>
      <div className='w-full max-w-sm'>
        <Card>
          <CardHeader>
            <CardTitle>Reset password</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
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

                <Button type='submit'>Reset password</Button>
                {serverError && <Error>{serverError}</Error>}
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
