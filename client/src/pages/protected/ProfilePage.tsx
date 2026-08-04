import { useAppSelector } from "src/store/hooks";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfilePage() {
  const user = useAppSelector((state) => state.user.user);

  return (
    <div className='mx-auto mt-8 w-full max-w-sm'>
      <Card>
        <CardContent className='flex flex-col gap-2'>
          <p>
            Hey <b>{user?.username}</b> ! Check the github repository:
          </p>
          <a
            className='text-primary underline-offset-4 hover:underline'
            href='https://github.com/flaviuse/mern-authentification'>
            https://github.com/flaviuse/mern-authentification
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
