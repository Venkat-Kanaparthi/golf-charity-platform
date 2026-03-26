const fs = require('fs');
const path = require('path');

const loginPath = 'c:/golf-charity-platform/app/(auth)/login/page.tsx';
const signupPath = 'c:/golf-charity-platform/app/(auth)/signup/page.tsx';

fs.mkdirSync(path.dirname(loginPath), { recursive: true });
fs.mkdirSync(path.dirname(signupPath), { recursive: true });

fs.writeFileSync(loginPath, `import { AuthForm } from '@/components/auth/AuthForm';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <AuthForm type="login" />
      <p className="mt-6 text-muted-foreground">
        Don't have an account?{' '}
        <Link href="/signup" className="text-primary hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </div>
  );
}
`);

fs.writeFileSync(signupPath, `import { AuthForm } from '@/components/auth/AuthForm';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8 max-w-md">
        <h1 className="text-4xl font-extrabold mb-3 tracking-tight">Join the Club</h1>
        <p className="text-muted-foreground text-lg">
          Support charities, submit your scores, and win premium golf prizes.
        </p>
      </div>
      <AuthForm type="signup" />
      <p className="mt-6 text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="text-primary hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}
`);
console.log('Auth pages created successfully');
