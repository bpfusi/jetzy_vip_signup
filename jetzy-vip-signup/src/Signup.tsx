import Layout from './Layout'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

async function checkEmailExists(email: string): Promise<boolean> {
  // Placeholder: simulate API call — always returns false (no existing accounts)
  await new Promise(resolve => setTimeout(resolve, 200));
  return false;
}

async function createUser(data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}): Promise<void> {
  // Placeholder: simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log('Creating user:', data);
}

function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-400 text-[12px] mt-1.5 pl-5">{message}</p>;
}

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required.';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required.';

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const exists = await checkEmailExists(formData.email);
      if (exists) newErrors.email = 'An account with this email already exists.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length <= 8) {
      newErrors.password = 'Password must be longer than 8 characters.';
    } else if (!/\d/.test(formData.password)) {
      newErrors.password = 'Password must include at least one number.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms and Conditions.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await createUser({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate('/success');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-5 py-[13px] rounded-full bg-transparent border ${
      errors[field] ? 'border-red-400/70' : 'border-white/30'
    } text-white placeholder:text-white/55 text-[14px] focus:outline-none focus:border-white/60 transition-colors duration-150`;

  return (
    <Layout>
      <div
        className="w-full max-w-[620px] rounded-2xl p-10 mx-4"
        style={{ backgroundColor: 'rgba(14, 7, 2, 0.72)' }}
      >
        <h2 className="text-white text-[26px] font-bold text-center mb-8 tracking-tight">
          Signup For Jetzy VIP
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <div className="flex gap-4">
            <div className="flex-1 min-w-0">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className={inputClass('firstName')}
              />
              <FieldError message={errors.firstName} />
            </div>
            <div className="flex-1 min-w-0">
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className={inputClass('lastName')}
              />
              <FieldError message={errors.lastName} />
            </div>
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={inputClass('email')}
            />
            <FieldError message={errors.email} />
          </div>

          <div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`${inputClass('password')} pr-12`}
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors duration-150 focus-visible:outline-none"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
            <FieldError message={errors.password} />
          </div>

          <div>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`${inputClass('confirmPassword')} pr-12`}
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowConfirmPassword(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors duration-150 focus-visible:outline-none"
              >
                {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
            <FieldError message={errors.confirmPassword} />
          </div>

          <div>
            <div className="flex items-center gap-3 mt-1">
              <input
                type="checkbox"
                id="terms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className={`w-[18px] h-[18px] shrink-0 appearance-none border ${
                  errors.agreeToTerms ? 'border-red-400/70' : 'border-white/50'
                } rounded-sm bg-transparent cursor-pointer checked:bg-[#F5A623] checked:border-[#F5A623]`}
              />
              <label htmlFor="terms" className="text-white/75 text-[14px] select-none cursor-pointer">
                I agree to the{' '}
                <a href="#" className="text-[#F5A623] hover:text-[#e09520] transition-colors duration-150">
                  Terms and Conditions
                </a>
              </label>
            </div>
            <FieldError message={errors.agreeToTerms} />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full py-[14px] rounded-full bg-[#F5A623] text-[#1A0E07] text-[15px] font-semibold tracking-wide
                      transition-[background-color,opacity] duration-200
                      hover:bg-[#e09520]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2
                      active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating Account…' : 'Get My VIP Invite'}
          </button>
        </form>
      </div>
    </Layout>
  );
}
