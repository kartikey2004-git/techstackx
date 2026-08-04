import { Alert, AlertDescription } from "@/components/ui/alert";

interface ErrorProps {
  children?: JSX.Element | string;
}

export const Error = ({ children }: ErrorProps): JSX.Element => {
  return (
    <Alert variant='destructive'>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
};
