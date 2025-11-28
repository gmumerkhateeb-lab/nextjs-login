"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem("user");

    if (!userStr) {
      // Not logged in, redirect to login
      router.push("/login");
      return;
    }

    const userData = JSON.parse(userStr);

    if (!userData.loggedIn) {
      // Not logged in, redirect to login
      router.push("/login");
      return;
    }

    setUser(userData);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (loading) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.loadingText}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Welcome! 👋</h1>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>

        {user?.name && (
          <div style={styles.welcomeCard}>
            <p style={styles.welcomeText}>
              Welcome, <strong>{user.name}</strong>
            </p>
          </div>
        )}

        <div style={styles.infoCard}>
          <h2 style={styles.cardTitle}>Account Information</h2>

          {user?.email && (
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Email:</span>
              <span style={styles.infoValue}>{user.email}</span>
            </div>
          )}

          {user?.name && (
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Name:</span>
              <span style={styles.infoValue}>{user.name}</span>
            </div>
          )}

          {user?.loginTime && (
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Last Login:</span>
              <span style={styles.infoValue}>{user.loginTime}</span>
            </div>
          )}

          {user?.signupTime && (
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Signup Date:</span>
              <span style={styles.infoValue}>{user.signupTime}</span>
            </div>
          )}
        </div>

        <div style={styles.navigationCard}>
          <Link href="/" style={styles.linkButton}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "20px",
  },
  container: {
    width: "100%",
    maxWidth: "500px",
    padding: "40px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "2.5rem",
    color: "#333",
    margin: 0,
  },
  logoutButton: {
    padding: "10px 20px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  welcomeCard: {
    backgroundColor: "#d4edda",
    border: "1px solid #c3e6cb",
    borderRadius: "5px",
    padding: "20px",
    marginBottom: "30px",
  },
  welcomeText: {
    color: "#155724",
    fontSize: "1.1rem",
    margin: 0,
  },
  infoCard: {
    backgroundColor: "#f8f9fa",
    border: "1px solid #dee2e6",
    borderRadius: "5px",
    padding: "20px",
    marginBottom: "30px",
  },
  cardTitle: {
    fontSize: "1.3rem",
    color: "#333",
    marginBottom: "20px",
    marginTop: 0,
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    paddingBottom: "12px",
    marginBottom: "12px",
    borderBottom: "1px solid #dee2e6",
  },
  infoLabel: {
    fontWeight: "600",
    color: "#333",
  },
  infoValue: {
    color: "#666",
  },
  navigationCard: {
    textAlign: "center",
  },
  linkButton: {
    display: "inline-block",
    padding: "12px 30px",
    backgroundColor: "#007bff",
    color: "white",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "600",
    transition: "background-color 0.3s",
  },
  loadingText: {
    fontSize: "1.2rem",
    color: "#666",
  },
};
