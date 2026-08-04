import { Navigate, useNavigate, useParams } from "react-router-dom";
import { attemptGetConfirmation } from "../store/thunks/auth";
import { AuthLayout, Error } from "../components";
import { useAppDispatch } from "src/store/hooks";
import { useServerError } from "src/hooks/useServerError";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function RegisterConfirmationPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { serverError, handleServerError } = useServerError();

  const { token } = useParams<{ token: string }>();

  if (!token) {
    return <Navigate to='/home' replace />;
  }

  const handleSubmit = () => {
    dispatch(attemptGetConfirmation(token, navigate)).catch(handleServerError);
  };

  return (
    <AuthLayout>
      <div className='w-full max-w-sm'>
        <Card>
          <CardContent className='flex flex-col gap-4'>
            <p>Click here to confirm your email</p>

            <Button onClick={handleSubmit}>Confirmation</Button>
            {serverError && <Error>{serverError}</Error>}
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
