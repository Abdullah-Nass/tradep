import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../contexts/AuthContext";
import Button from "../ui/button";
import { Google } from "react-bootstrap-icons";
import {
  signUp,
  signInWithGoogle,
  AppAuthError,
} from "../../services/auth.service";
import { toast } from "sonner";
import { useState } from "react";

const signupSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupForm() {
  const { t } = useTranslation("common");
  const { loading } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsGoogleLoading(true);

    try {
      await signUp(data.email, data.password);
      toast.success(t("auth.signup_success"));
      navigate("/", { replace: true });
    } catch (error) {
      const appError =
        error instanceof AppAuthError
          ? error
          : new AppAuthError("auth/unknown", "auth.errors.signup_failed");
      setError("root", {
        type: "server",
        message: t(appError.i18nKey),
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const onGoogleSignUp = async () => {
    setIsGoogleLoading(true);

    try {
      await signInWithGoogle();
      toast.success(t("auth.signup_success"));
      navigate("/", { replace: true });
    } catch (error) {
      const appError =
        error instanceof AppAuthError
          ? error
          : new AppAuthError("auth/unknown", "auth.errors.signup_failed");
      setError("root", {
        type: "server",
        message: t(appError.i18nKey),
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="card shadow-sm border-0 mx-auto" style={{ maxWidth: 430 }}>
      <div className="card-body p-4 p-md-5">
        <div className="text-center mb-4">
          <h2 className="h4 fw-semibold mb-2">{t("auth.signup_title")}</h2>
          <p className="text-body-secondary small">
            {t("auth.signup_subtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-4">
            <label htmlFor="signup-email" className="form-label">
              {t("auth.email")}
            </label>
            <input
              id="signup-email"
              type="email"
              {...register("email")}
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="you@example.com"
            />
            {errors.email && (
              <div className="invalid-feedback">
                {t("auth.errors.invalid_email")}
              </div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="signup-password" className="form-label">
              {t("auth.password")}
            </label>
            <input
              id="signup-password"
              type="password"
              {...register("password")}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
            />
            {errors.password && (
              <div className="invalid-feedback">
                {t("auth.errors.password_short")}
              </div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="signup-confirm-password" className="form-label">
              {t("auth.confirm_password")}
            </label>
            <input
              id="signup-confirm-password"
              type="password"
              {...register("confirmPassword")}
              className={`form-control ${
                errors.confirmPassword ? "is-invalid" : ""
              }`}
            />
            {errors.confirmPassword && (
              <div className="invalid-feedback">
                {t("auth.errors.passwords_do_not_match")}
              </div>
            )}
          </div>

          {errors.root && (
            <div className="mb-4 alert alert-danger" role="alert">
              {errors.root.message}
            </div>
          )}

          <Button
            variant="primary"
            type="submit"
            className="w-100 mb-4"
            disabled={loading || isSubmitting || isGoogleLoading}
          >
            {t("auth.signUp")}
          </Button>

          <div className="text-center mb-4">
            <span className="text-body-secondary small">{t("auth.or")}</span>
          </div>

          <Button
            variant="primary-outline"
            type="button"
            className="w-100 mb-4 d-flex gap-3 justify-content-center align-items-center"
            disabled={loading || isSubmitting || isGoogleLoading}
            onClick={onGoogleSignUp}
          >
            <Google /> {t("auth.google")}
          </Button>

          <div className="text-center">
            {t("auth.haveAccount")}
            <Link
              to="/login"
              className="text-primary fw-semibold text-decoration-none"
            >
              {t("auth.signIn")}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
