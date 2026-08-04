import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { attemptLogin } from "../store/thunks/auth";
import { AuthLayout, Error } from "../components";
import { Credentials } from "src/store/actions/user";
import { useAppDispatch } from "src/store/hooks";
import { useServerError } from "src/hooks/useServerError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type LoginFormValues = Credentials;

export default function LoginPage() {
  const { serverError, handleServerError } = useServerError();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const initialValues: LoginFormValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object({
    username: Yup.string().min(3).max(50).required("Required"),
    password: Yup.string().min(5).max(255).required("Required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (values: LoginFormValues) => {
    dispatch(attemptLogin(values, navigate)).catch(handleServerError);
  };

  return (
    <AuthLayout>
      <div className='w-full max-w-sm'>
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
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

                <Link className='text-sm text-primary underline-offset-4 hover:underline' to='/login/forgot'>
                  Forgot your password?
                </Link>

                <Button type='submit'>Login</Button>
                {serverError && <Error>{serverError}</Error>}
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
        <p className='mt-4 text-center text-sm'>
          Or <Link className='text-primary underline-offset-4 hover:underline' to='/register'>Sign Up</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
