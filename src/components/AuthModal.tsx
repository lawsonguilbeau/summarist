import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../firebase/init";
import { useAuth } from "../context/AuthContext";
import { useModal } from "../context/ModalContext";
import { FaUser, FaGoogle } from "react-icons/fa";

export default function AuthModal() {
  const { modalType, openAuthModal, closeAuthModal } = useModal();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const { guestLogin } = useAuth();
  const navigate = useNavigate();

  if (!modalType) return null;

  const formatAuthError = (errorCode: string) => {
    switch (errorCode) {
      case "auth/invalid-email":
      case "auth/email-already-in-use":
        return "Invalid email address.";
      case "auth/weak-password":
        return "Short password (must be at least 6 characters).";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "User not found or incorrect password.";
      default:
        return "An error occurred. Please try again.";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (modalType === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (modalType === "register") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else if (modalType === "reset") {
        await sendPasswordResetEmail(auth, email);
        setResetSent(true);
        return;
      }
      closeAuthModal();
      navigate("/for-you");
    } catch (err: any) {
      setError(formatAuthError(err.code));
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      closeAuthModal();
      navigate("/for-you");
    } catch (err: any) {
      setError("Google sign-in failed. Please try again.");
    }
  };

  const handleGuestLogin = async () => {
    try {
      // If guestLogin is defined in AuthContext, call it.
      // Otherwise, sign in directly with test guest credentials:
      if (guestLogin) {
        await guestLogin();
      } else {
        await signInWithEmailAndPassword(auth, "guest@gmail.com", "guest123");
      }
      closeAuthModal();
      navigate("/for-you");
    } catch (err: any) {
      // Fallback if the guest account doesn't exist in Firebase Auth yet, try creating it automatically or show message
      try {
        await createUserWithEmailAndPassword(
          auth,
          "guest@gmail.com",
          "guest123",
        );
        closeAuthModal();
        navigate("/for-you");
      } catch (createErr: any) {
        setError(
          "Failed to sign in as guest. Please ensure guest@gmail.com / guest123 is created in Firebase.",
        );
      }
    }
  };

  return (
    <div className="auth__wrapper">
      <div className="auth__content">
        <button onClick={closeAuthModal} className="auth__close--btn">
          ✕
        </button>

        <h2 className="auth__title">
          {modalType === "login" && "Log in to Summarist"}
          {modalType === "register" && "Sign up to Summarist"}
          {modalType === "reset" && "Reset your password"}
        </h2>

        {error && (
          <p className="bg-red-50 text-red-500 text-sm p-3 rounded-lg mb-4 text-center font-medium border border-red-200">
            {error}
          </p>
        )}

        {resetSent ? (
          <div className="text-center py-6">
            <p className="text-emerald-600 font-medium mb-6">
              Password reset link sent! Check your email inbox.
            </p>
            <button onClick={() => openAuthModal("login")} className="btn">
              Back to Login
            </button>
          </div>
        ) : (
          <>
            {modalType === "login" && (
              <>
                <button
                  type="button"
                  onClick={handleGuestLogin}
                  className="btn__guest"
                >
                  <FaUser className="text-white text-base shrink-0" />
                  <span>Login as a Guest</span>
                </button>

                <div className="auth__separator">
                  <span>or</span>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="btn__google"
                >
                  <FaGoogle className="text-white text-base shrink-0" />
                  <span>Login with Google</span>
                </button>

                <div className="auth__separator">
                  <span>or</span>
                </div>
              </>
            )}

            {modalType === "register" && (
              <>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="btn__google"
                >
                  <FaGoogle className="text-white text-base shrink-0" />
                  <span>Sign up with Google</span>
                </button>

                <div className="auth__separator">
                  <span>or</span>
                </div>
              </>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="auth__input"
              />
              {modalType !== "reset" && (
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="auth__input"
                />
              )}
              <button type="submit" className="btn mt-2">
                {modalType === "login" && "Login"}
                {modalType === "register" && "Sign up"}
                {modalType === "reset" && "Send Reset Link"}
              </button>
            </form>

            <div className="mt-4 text-center text-sm flex flex-col gap-3">
              {modalType === "login" && (
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    openAuthModal("reset");
                  }}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Forgot your password?
                </button>
              )}

              <div className="auth__switch--mode">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    openAuthModal(modalType === "login" ? "register" : "login");
                  }}
                  className="text-[#032b41] hover:underline font-semibold text-sm"
                >
                  {modalType === "login"
                    ? "Don't have an account?"
                    : "Already have an account?"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
