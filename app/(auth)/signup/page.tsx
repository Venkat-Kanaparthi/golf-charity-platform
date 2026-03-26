import { AuthForm } from '@/components/auth/AuthForm';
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
