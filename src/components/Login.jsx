import { LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function getFriendlyError(error) {
  const errorCode = error?.code || "";

  switch (errorCode) {
    case "auth/email-already-in-use":
      return "That email is already registered. Try logging in instead.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/invalid-credential":
      return "Email or password is incorrect.";
    case "auth/missing-password":
      return "Please enter your password.";
    case "auth/user-not-found":
      return "No account was found with that email.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a little and try again.";
    default:
      return "Authentication could not be completed. Make sure Email/Password sign-in is enabled in Firebase Authentication.";
  }
}

export default function Login() {
  const { user, firstName, authLoading, loginWithEmail, signupWithEmail } =
    useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(initialForm);

  const mode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const redirectTo = searchParams.get("redirect") || "/";

  useEffect(() => {
    setFormData(initialForm);
    setError("");
    setIsSubmitting(false);
  }, [mode]);

  function updateField(field, value) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail || !formData.password) {
      setError("Please fill in email and password.");
      setIsSubmitting(false);
      return;
    }

    if (mode === "signup") {
      if (!trimmedName) {
        setError("Please enter your name.");
        setIsSubmitting(false);
        return;
      }

      if (formData.password.length < 6) {
        setError("Password should be at least 6 characters.");
        setIsSubmitting(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        setIsSubmitting(false);
        return;
      }
    }

    try {
      if (mode === "signup") {
        await signupWithEmail({
          name: trimmedName,
          email: trimmedEmail,
          password: formData.password,
        });
      } else {
        await loginWithEmail({
          email: trimmedEmail,
          password: formData.password,
        });
      }

      setFormData(initialForm);
      navigate(redirectTo);
    } catch (authError) {
      console.error(authError);
      setError(getFriendlyError(authError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden rounded-[36px] bg-[#1d120d] p-4 text-white shadow-soft sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,182,99,0.28),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(64,147,96,0.24),transparent_25%)]" />
      <div className="absolute left-10 top-10 h-44 w-44 rounded-full bg-saffron-400/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-basil-500/20 blur-3xl" />

      <div className="relative w-full max-w-md rounded-[30px] border border-white/20 bg-white/[0.12] p-6 shadow-soft backdrop-blur-2xl sm:p-8">
        <div className="flex rounded-full border border-white/20 bg-black/10 p-1">
          <Link
            to="/auth?mode=login"
            className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-ink"
                : "text-white/75 hover:text-white"
            }`}
          >
            Login
          </Link>
          <Link
            to="/auth?mode=signup"
            className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold transition ${
              mode === "signup"
                ? "bg-white text-ink"
                : "text-white/75 hover:text-white"
            }`}
          >
            Sign up
          </Link>
        </div>

        <div className="mt-8 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.14] text-white">
            <UserRound className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold">
            {authLoading
              ? "Loading"
              : user
                ? `Hi, ${firstName}`
                : mode === "signup"
                  ? "Sign up"
                  : "Login"}
          </h2>
        </div>

        {authLoading ? (
          <div className="mt-8 rounded-[24px] border border-white/15 bg-white/10 px-4 py-8 text-center text-sm text-white/75">
            Checking account...
          </div>
        ) : user ? (
          <div className="mt-8 rounded-[24px] border border-emerald-300/30 bg-emerald-400/10 p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-300/20 text-emerald-100">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="mt-4 font-semibold text-white">Signed in successfully</p>
            <Link to={redirectTo} className="spice-button mt-5 w-full">
              Continue to app
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "signup" ? (
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/85">
                  Full name
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                  <UserRound className="h-5 w-5 text-white/60" />
                  <input
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    placeholder="Dhanush"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  />
                </div>
              </div>
            ) : null}

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/85">
                Email address
              </label>
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                <Mail className="h-5 w-5 text-white/60" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/85">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                <LockKeyhole className="h-5 w-5 text-white/60" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(event) => updateField("password", event.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                />
              </div>
            </div>

            {mode === "signup" ? (
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/85">
                  Confirm password
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                  <LockKeyhole className="h-5 w-5 text-white/60" />
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(event) =>
                      updateField("confirmPassword", event.target.value)
                    }
                    placeholder="Repeat password"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  />
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-2xl border border-rose-300/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-ink transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting
                ? mode === "signup"
                  ? "Creating account..."
                  : "Logging in..."
                : mode === "signup"
                  ? "Create account"
                  : "Login"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
