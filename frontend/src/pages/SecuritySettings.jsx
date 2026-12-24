import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiArrowLeft,
    FiShield,
    FiEye,
    FiEyeOff,
    FiLock,
    FiCheck
} from "react-icons/fi";
import { authService } from "../services/authService.js";
import "../styles/Settings.css";

const SecuritySettings = () => {
    const navigate = useNavigate();

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [visibility, setVisibility] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [saving, setSaving] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;

    const requirements = [
        {
            label: "At least 8 characters",
            valid: passwords.newPassword.length >= 8
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(passwords.newPassword)
        },
        {
            label: "One lowercase letter",
            valid: /[a-z]/.test(passwords.newPassword)
        },
        {
            label: "One number",
            valid: /[0-9]/.test(passwords.newPassword)
        },
        {
            label: "One special character",
            valid: /[^a-zA-Z0-9\s]/.test(passwords.newPassword)
        }
    ];

    const strength = requirements.filter(
        item => item.valid
    ).length;

    const strengthLabel =
        strength === 5 ? "Strong" :
        strength >= 3 ? "Medium" :
        strength > 0 ? "Weak" : "";

    const handleChange = (event) => {
        const { name, value } = event.target;

        setPasswords(prev => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };

    const toggleVisibility = (field) => {
        setVisibility(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (strength !== 5) {
            setError("Please meet all password requirements.");
            return;
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (passwords.currentPassword === passwords.newPassword) {
            setError("New password must differ from current password.");
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(
                `${apiUrl}/api/security/change-password`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(passwords)
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.message || "Password update failed"
                );
            }

            setSuccess(
                "Password changed successfully. Please sign in again."
            );

            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

            try {
                await authService.logout();
            } catch (err) {
                console.error("Logout failed:", err);
                setError(
                    "Password changed, but sign-out failed. Please sign out manually."
                );
                return;
            }

            navigate("/login", { replace: true });

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const fields = [
        {
            name: "currentPassword",
            label: "Current Password",
            placeholder: "Enter current password",
            autoComplete: "current-password"
        },
        {
            name: "newPassword",
            label: "New Password",
            placeholder: "Enter new password",
            autoComplete: "new-password"
        },
        {
            name: "confirmPassword",
            label: "Confirm New Password",
            placeholder: "Confirm new password",
            autoComplete: "new-password"
        }
    ];

    return (
        <div className="cm-settings-page">

            <div className="cm-settings-card">

                <button
                    className="cm-settings-back"
                    onClick={() => navigate("/chatarea")}
                >
                    <FiArrowLeft /> Back to Chat
                </button>

                <div className="cm-settings-heading">
                    <FiShield />
                    <h1>Security Settings</h1>
                    <p>Manage your account security</p>
                </div>

                <div className="cm-security-title">
                    <FiLock />
                    <h2>Change Password</h2>
                </div>

                <form onSubmit={handleSubmit}>

                    {fields.map(field => (
                        <div
                            className="cm-settings-field"
                            key={field.name}
                        >

                            <label htmlFor={field.name}>
                                {field.label}
                            </label>

                            <div className="cm-password-wrapper">

                                <input
                                    id={field.name}
                                    name={field.name}
                                    type={
                                        visibility[field.name]
                                            ? "text"
                                            : "password"
                                    }
                                    value={passwords[field.name]}
                                    onChange={handleChange}
                                    placeholder={field.placeholder}
                                    autoComplete={field.autoComplete}
                                    required
                                />

                                <button
                                    type="button"
                                    className="cm-password-toggle"
                                    aria-label={
                                        visibility[field.name]
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    onClick={() =>
                                        toggleVisibility(field.name)
                                    }
                                >
                                    {visibility[field.name]
                                        ? <FiEyeOff />
                                        : <FiEye />}
                                </button>

                            </div>

                            {field.name === "newPassword" && (
                                <>
                                    <div className="cm-strength-track">
                                        <div
                                            className={`cm-strength-fill ${strengthLabel.toLowerCase()}`}
                                            style={{
                                                width: `${strength * 20}%`
                                            }}
                                        />
                                    </div>

                                    {strengthLabel && (
                                        <small className="cm-strength-label">
                                            Password strength: {strengthLabel}
                                        </small>
                                    )}
                                </>
                            )}

                        </div>
                    ))}

                    <div className="cm-password-requirements">

                        <h3>Password Requirements</h3>

                        {requirements.map(item => (
                            <div
                                key={item.label}
                                className={`cm-requirement ${
                                    item.valid ? "valid" : ""
                                }`}
                            >
                                <FiCheck />
                                <span>{item.label}</span>
                            </div>
                        ))}

                    </div>

                    {error && (
                        <div className="cm-settings-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="cm-settings-success">
                            {success}
                        </div>
                    )}

                    <div className="cm-settings-actions">

                        <button
                            type="button"
                            className="cm-settings-cancel"
                            onClick={() => navigate("/chatarea")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="cm-settings-save"
                            disabled={saving || !!success}
                        >
                            <FiLock />

                            {saving
                                ? "Updating..."
                                : "Update Password"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default SecuritySettings;