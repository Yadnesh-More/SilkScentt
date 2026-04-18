'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSafeRedirectPath } from '@/lib/safe-redirect';
import { motion } from 'framer-motion';
import { CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

function calculateAge(dob: string) {
  if (!dob) return '';

  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return '';

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return age >= 0 ? String(age) : '';
}

export default function AuthPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [mockOtp, setMockOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');

  const [dob, setDob] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitMessage, setSubmitMessage] = useState('');

  const age = useMemo(() => calculateAge(dob), [dob]);

  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(mobile)) {
      setOtpMessage('Enter a valid 10-digit mobile number.');
      return;
    }

    const generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
    setMockOtp(generatedOtp);
    setIsOtpSent(true);
    setIsOtpVerified(false);
    setOtp('');
    setOtpMessage(`Mock OTP sent successfully: ${generatedOtp}`);
  };

  const handleVerifyOtp = () => {
    if (!isOtpSent) {
      setOtpMessage('Please request OTP first.');
      return;
    }

    if (otp === mockOtp) {
      setIsOtpVerified(true);
      setOtpMessage('Mobile number verified.');
      return;
    }

    setIsOtpVerified(false);
    setOtpMessage('Invalid OTP. Please try again.');
  };

  const preventCopyActions = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
  };

  const preventContextMenu = (e: React.MouseEvent<HTMLInputElement>) => {
    e.preventDefault();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitMessage('');

    if (!isOtpVerified) {
      setSubmitMessage('Please verify your mobile number with OTP.');
      return;
    }

    if (!name.trim()) {
      setSubmitMessage('Name is required.');
      return;
    }

    if (!email.trim()) {
      setSubmitMessage('Email is required.');
      return;
    }

    if (!passwordsMatch) {
      setSubmitMessage('Passwords do not match.');
      return;
    }

    if (!age) {
      setSubmitMessage('Please enter a valid date of birth.');
      return;
    }

    if (!address.trim()) {
      setSubmitMessage('Address is required.');
      return;
    }

    setSubmitMessage('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          mobile,
          dob,
          age: Number(age),
          address,
          password,
          otpVerified: isOtpVerified,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create account.');
      }

      const next = getSafeRedirectPath(
        typeof window !== 'undefined'
          ? new URLSearchParams(window.location.search).get('redirect')
          : null
      );
      router.push(next);
      router.refresh();
    } catch (error) {
      setSubmitMessage(
        error instanceof Error ? error.message : 'Failed to create account.'
      );
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 lg:py-24 bg-card border-b border-border">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-widest uppercase text-primary mb-4">Secure Access</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground">Create Account</h1>
            <p className="mt-6 text-muted-foreground">
              Verify mobile with OTP, complete profile details, and create your password.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card border border-border rounded-xl p-8 lg:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-muted-foreground">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    className="bg-background border-border h-12"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-muted-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="bg-background border-border h-12"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="mobile" className="text-sm text-muted-foreground">
                  Mobile Number
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    id="mobile"
                    name="mobile"
                    placeholder="Enter 10-digit mobile number"
                    className="bg-background border-border h-12"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                  <Button type="button" onClick={handleSendOtp} className="h-12 whitespace-nowrap">
                    <Smartphone className="mr-2 h-4 w-4" />
                    Send OTP
                  </Button>
                </div>
              </div>

              {isOtpSent && (
                <div className="space-y-2">
                  <label htmlFor="otp" className="text-sm text-muted-foreground">
                    Enter OTP
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      id="otp"
                      name="otp"
                      placeholder="6-digit OTP"
                      className="bg-background border-border h-12"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      required
                    />
                    <Button type="button" variant="outline" onClick={handleVerifyOtp} className="h-12">
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Verify OTP
                    </Button>
                  </div>
                </div>
              )}

              {otpMessage && (
                <p className={`text-sm ${isOtpVerified ? 'text-primary' : 'text-muted-foreground'}`}>
                  {otpMessage}
                </p>
              )}

              {isOtpVerified && (
                <p className="text-sm text-primary flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Mobile verified successfully
                </p>
              )}

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="dob" className="text-sm text-muted-foreground">
                    Date of Birth
                  </label>
                  <Input
                    id="dob"
                    name="dob"
                    type="date"
                    className="bg-background border-border h-12"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="age" className="text-sm text-muted-foreground">
                    Age (Auto Calculated)
                  </label>
                  <Input
                    id="age"
                    name="age"
                    className="bg-background border-border h-12"
                    value={age}
                    placeholder="Age will appear here"
                    readOnly
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="address" className="text-sm text-muted-foreground">
                  Address
                </label>
                <Textarea
                  id="address"
                  name="address"
                  rows={4}
                  className="bg-background border-border resize-none"
                  placeholder="Enter your full address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm text-muted-foreground">
                    Password
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    className="bg-background border-border h-12"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onCopy={preventCopyActions}
                    onCut={preventCopyActions}
                    onPaste={preventCopyActions}
                    onContextMenu={preventContextMenu}
                    autoComplete="new-password"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className="text-sm text-muted-foreground">
                    Confirm Password
                  </label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    className="bg-background border-border h-12"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onCopy={preventCopyActions}
                    onCut={preventCopyActions}
                    onPaste={preventCopyActions}
                    onContextMenu={preventContextMenu}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-sm text-destructive">Passwords do not match.</p>
              )}

              <Button type="submit" className="w-full h-12 text-sm tracking-widest uppercase">
                Continue
              </Button>

              {submitMessage && (
                <p
                  className={`text-sm ${
                    submitMessage.includes('successfully') ? 'text-primary' : 'text-destructive'
                  }`}
                >
                  {submitMessage}
                </p>
              )}
            </form>

            <p className="text-sm text-muted-foreground text-center mt-4">
              Already have an account?{' '}
              <a
                href="/login"
                className="text-primary hover:text-primary/80 underline underline-offset-4"
              >
                Login
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
