import type { Metadata } from 'next';
import { ForgotForm } from '../learner';

export const metadata: Metadata = { title: 'Reset your password · StemGrid' };

export default function ForgotPasswordPage() {
  return <ForgotForm />;
}
