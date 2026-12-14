import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../contexts/AuthContext";
import Button from "../ui/button";
import { Google } from "react-bootstrap-icons";
import {
  signIn,
  signInWithGoogle,
  AppAuthError,
} from "../../services/auth.service";
import { toast } from "sonner";
import { useState } from "react";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const { t } = useTranslation("common");
  const { loading } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsGoogleLoading(true);
    try {
      await signIn(data.email, data.password);
      toast.success(t("auth.login_success"));
      navigate("/", { replace: true });
    } catch (error) {
      const appError =
        error instanceof AppAuthError
          ? error
          : new AppAuthError("auth/unknown", "auth.errors.login_failed");
      setError("root", {
        type: "server",
        message: t(appError.i18nKey),
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const onGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success(t("auth.login_success"));
      navigate("/", { replace: true });
    } catch (error) {
      const appError =
        error instanceof AppAuthError
          ? error
          : new AppAuthError("auth/unknown", "auth.errors.login_failed");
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
          <h2 className="h4 fw-semibold mb-2">{t("auth.title")}</h2>
          <p className="text-body-secondary small">{t("auth.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-4">
            <label htmlFor="login-email" className="form-label">
              {t("auth.email")}
            </label>
            <input
              id="login-email"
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
            <label htmlFor="login-password" className="form-label">
              {t("auth.password")}
            </label>
            <input
              id="login-password"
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
            {t("auth.login")}
          </Button>

          <div className="text-center mb-4">
            <span className="text-body-secondary small">{t("auth.or")}</span>
          </div>

          <Button
            variant="primary-outline"
            type="button"
            className="w-100 mb-4 d-flex gap-3 justify-content-center align-items-center"
            disabled={loading || isSubmitting || isGoogleLoading}
            onClick={onGoogleSignIn}
          >
            <Google /> {t("auth.google")}
          </Button>

          <div className="text-center">
            {t("auth.noAccount")}
            <Link
              to="/signup"
              className="text-primary fw-semibold text-decoration-none"
            >
              {t("auth.createAccount")}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
