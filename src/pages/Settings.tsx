import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface SettingsProps {
  onOpenAuth: (mode: "login" | "register") => void;
}

export default function Settings({ onOpenAuth }: SettingsProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="wrapper">
      <div
        className="container settings__container"
        style={{
          width: "100%",
          maxWidth: "840px",
          padding: "40px 24px",
          boxSizing: "border-box",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "700",
            color: "#032b41",
            marginBottom: "32px",
          }}
        >
          Settings
        </h1>

        {!user ? (
          /* Not Logged In State */
          <div style={{ textAlign: "left", padding: "40px 0" }}>
            <img
              src="https://summarist.vercel.app/static/media/login.1648a0d0fe3cbfffcf05.png"
              alt="Login required"
              style={{ maxWidth: "280px", marginBottom: "24px" }}
            />
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "16px",
              }}
            >
              Log in to your account to see your details.
            </h3>
            <button
              onClick={() => onOpenAuth("login")}
              style={{
                backgroundColor: "#2bd97c",
                color: "#032b41",
                border: "none",
                borderRadius: "4px",
                padding: "12px 32px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </div>
        ) : (
          /* Logged In State */
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              backgroundColor: "#fff",
              borderRadius: "8px",
            }}
          >
            {/* Subscription Plan Section */}
            <div
              style={{
                borderBottom: "1px solid #e1e7ec",
                paddingBottom: "24px",
              }}
            >
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#032b41",
                  marginBottom: "8px",
                }}
              >
                Your Subscription plan
              </div>
              <div
                style={{
                  fontSize: "15px",
                  color: "#394547",
                  marginBottom: "16px",
                  textTransform: "capitalize",
                }}
              >
                {user.isSubscribed
                  ? user.subscriptionPlan || "premium"
                  : "Basic"}
              </div>

              {!user.isSubscribed && (
                <button
                  onClick={() => navigate("/choose-plan")}
                  style={{
                    backgroundColor: "#2bd97c",
                    color: "#032b41",
                    border: "none",
                    borderRadius: "4px",
                    padding: "10px 20px",
                    fontSize: "14px",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  Upgrade to Premium
                </button>
              )}
            </div>

            {/* User Email Section */}
            <div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#032b41",
                  marginBottom: "8px",
                }}
              >
                Email
              </div>
              <div style={{ fontSize: "15px", color: "#394547" }}>
                {user.email || "jiggymac12@gmail.com"}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
