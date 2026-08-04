import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className='mx-auto mt-8 w-full max-w-sm'>
      <Card>
        <CardContent className='flex flex-col gap-2'>
          <p>Check the github repo :</p>
          <a
            className='text-primary underline-offset-4 hover:underline'
            href='https://github.com/flaviuse/mern-authentification'
            data-test-id='homepage-anchor'>
            https://github.com/flaviuse/mern-authentification
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
