import { useState } from "react";
import { FaCheck, FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function ChoosePlan() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">(
    "annually",
  );
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div
      className="container"
      style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "80px" }}
    >
      <div className="row" style={{ paddingTop: "40px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#032b41",
              marginBottom: "16px",
            }}
          >
            Get unlimited access to many growing book summaries
          </h1>
          <p style={{ fontSize: "18px", color: "#6b757b" }}>
            Enhance your knowledge, sharpen your skills, and decide what to read
            next.
          </p>
        </div>

        {/* Pricing Toggle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              backgroundColor: "#f1f6f4",
              borderRadius: "30px",
              padding: "4px",
              display: "flex",
              gap: "8px",
            }}
          >
            <button
              onClick={() => setBillingCycle("annually")}
              style={{
                padding: "10px 24px",
                borderRadius: "20px",
                border: "none",
                backgroundColor:
                  billingCycle === "annually" ? "#032b41" : "transparent",
                color: billingCycle === "annually" ? "#fff" : "#032b41",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              Annual (7-day free trial)
            </button>
            <button
              onClick={() => setBillingCycle("monthly")}
              style={{
                padding: "10px 24px",
                borderRadius: "20px",
                border: "none",
                backgroundColor:
                  billingCycle === "monthly" ? "#032b41" : "transparent",
                color: billingCycle === "monthly" ? "#fff" : "#032b41",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "64px",
          }}
        >
          {/* Free Plan */}
          <div
            style={{
              border: "1px solid #e1e7ec",
              borderRadius: "12px",
              padding: "32px",
              backgroundColor: "#fff",
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "8px",
              }}
            >
              Basic
            </h3>
            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "24px",
              }}
            >
              $0{" "}
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#6b757b",
                }}
              >
                / month
              </span>
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "0 0 32px 0",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#394547",
                }}
              >
                <FaCheck style={{ color: "#2bd97c" }} /> Limited book selection
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#394547",
                }}
              >
                <FaCheck style={{ color: "#2bd97c" }} /> 3-minute daily summary
              </li>
            </ul>
            <button
              disabled
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "6px",
                border: "1px solid #e1e7ec",
                backgroundColor: "#f8f9fa",
                color: "#6b757b",
                fontWeight: "600",
                cursor: "not-allowed",
              }}
            >
              Current Plan
            </button>
          </div>

          {/* Premium Plan */}
          <div
            style={{
              border: "2px solid #2bd97c",
              borderRadius: "12px",
              padding: "32px",
              backgroundColor: "#fff",
              position: "relative",
              boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-12px",
                right: "24px",
                backgroundColor: "#2bd97c",
                color: "#032b41",
                fontSize: "12px",
                fontWeight: "700",
                padding: "4px 12px",
                borderRadius: "12px",
                textTransform: "uppercase",
              }}
            >
              Popular
            </div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "8px",
              }}
            >
              Premium {billingCycle === "annually" ? "Annual" : "Monthly"}
            </h3>
            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#032b41",
                marginBottom: "24px",
              }}
            >
              {billingCycle === "annually" ? "$79.99" : "$9.99"}{" "}
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#6b757b",
                }}
              >
                {billingCycle === "annually" ? "/ year" : "/ month"}
              </span>
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "0 0 32px 0",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#394547",
                }}
              >
                <FaCheck style={{ color: "#2bd97c" }} /> Unlimited access to all
                summaries
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#394547",
                }}
              >
                <FaCheck style={{ color: "#2bd97c" }} /> Audio & text formats
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#394547",
                }}
              >
                <FaCheck style={{ color: "#2bd97c" }} /> Offline listening
                support
              </li>
              {billingCycle === "annually" && (
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "#394547",
                    fontWeight: "600",
                  }}
                >
                  <FaCheck style={{ color: "#2bd97c" }} /> 7-day free trial
                  included
                </li>
              )}
            </ul>
            <button
              onClick={() =>
                alert(`Redirecting to checkout for ${billingCycle} plan...`)
              }
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#2bd97c",
                color: "#032b41",
                fontWeight: "700",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
            >
              {billingCycle === "annually"
                ? "Start 7-Day Free Trial"
                : "Upgrade to Premium"}
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: "40px" }}>
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#032b41",
              textAlign: "center",
              marginBottom: "32px",
            }}
          >
            Frequently Asked Questions
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {[
              {
                q: "How does the 7-day free trial work?",
                a: "You have full access to all Premium features for 7 days. If you cancel before the trial ends, you won't be charged.",
              },
              {
                q: "Can I cancel my subscription at any time?",
                a: "Yes, you can cancel your subscription easily right from your account settings at any time with no extra fees.",
              },
              {
                q: "What's included in the Premium membership?",
                a: "You get unlimited access to our entire library of book summaries in both audio and text formats, curated expert recommendations, and offline listening.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #e1e7ec",
                  borderRadius: "8px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  style={{
                    width: "100%",
                    padding: "20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "16px",
                    color: "#032b41",
                    textAlign: "left",
                  }}
                >
                  {faq.q}
                  {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openFaq === index && (
                  <div
                    style={{
                      padding: "0 20px 20px 20px",
                      color: "#6b757b",
                      lineHeight: "1.6",
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
