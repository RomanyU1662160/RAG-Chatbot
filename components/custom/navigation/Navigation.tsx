import { Button } from '@/components/ui/button';
import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';

function Navigation() {
  return (
    <nav className='w-full h-16 ' suppressHydrationWarning>
      <div className='flex  h-full  items-center justify-between px-2 mx-auto bg-slate-100 shadow-sm'>
        <div className='font-bold text-lg'>Rag Chatbot</div>
        <div className='flex items-center gap-4'>
          <SignedOut>
            <SignInButton mode='modal'>
              <Button variant='ghost'>Sign In</Button>
            </SignInButton>
            <SignUpButton mode='modal'>
              <Button className='bg-[var(--custom-main)]'>Sign Up</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
