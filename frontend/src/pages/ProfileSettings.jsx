import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiUser, FiSave } from "react-icons/fi";
import "../styles/Settings.css";

const ProfileSettings = () => {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        username: "",
        email: "",
        bio: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const response = await fetch(
                    `${apiUrl}/api/profile`,
                    { credentials: "include" }
                );

                if (!response.ok) {
                    throw new Error("Unable to load profile");
                }

                const data = await response.json();
                setProfile(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [apiUrl]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));

        setSuccess("");
        setError("");
    };

    const handleSave = async (event) => {
        event.preventDefault();

        setSaving(true);
        setSuccess("");
        setError("");

        try {
            const response = await fetch(
                `${apiUrl}/api/profile`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: profile.email,
                        bio: profile.bio
                    })
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.message || "Profile update failed"
                );
            }

            setProfile({
                username: data.username,
                email: data.email,
                bio: data.bio
            });

            // Synchronize updated email with localStorage
            let synchronizationFailed = false;

            ["currentUser", "user"].forEach(key => {
                try {
                    const storedUser = localStorage.getItem(key);

                    if (storedUser) {
                        const user = JSON.parse(storedUser);

                        localStorage.setItem(
                            key,
                            JSON.stringify({
                                ...user,
                                email: data.email
                            })
                        );
                    }
                } catch (err) {
                    synchronizationFailed = true;
                    console.error("Profile synchronization failed", err);
                }
            });

            // Notify Navbar about the updated profile
            window.dispatchEvent(
                new Event("chatmate-profile-updated")
            );

            setSuccess("Profile updated successfully!");

            if (synchronizationFailed) {
                setError(
                    "Profile saved, but local information could not be refreshed. Please sign in again."
                );
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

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
                    <FiUser />
                    <h1>Profile Settings</h1>
                    <p>Manage your personal information</p>
                </div>

                {loading ? (
                    <p>Loading profile...</p>
                ) : (
                    <>
                        <div className="cm-profile-avatar">
                            {profile.username
                                ?.charAt(0)
                                ?.toUpperCase() || "U"}
                        </div>

                        <h2 className="cm-profile-name">
                            {profile.username}
                        </h2>

                        <form onSubmit={handleSave}>

                            <div className="cm-settings-field">
                                <label>Username</label>

                                <input
                                    type="text"
                                    value={profile.username}
                                    readOnly
                                />

                                <small>
                                    Username cannot be changed.
                                </small>
                            </div>

                            <div className="cm-settings-field">
                                <label htmlFor="profile-email">
                                    Email Address
                                </label>

                                <input
                                    id="profile-email"
                                    type="email"
                                    name="email"
                                    value={profile.email}
                                    onChange={handleChange}
                                    maxLength={254}
                                    required
                                />
                            </div>

                            <div className="cm-settings-field">
                                <label htmlFor="profile-bio">
                                    Bio
                                </label>

                                <textarea
                                    id="profile-bio"
                                    name="bio"
                                    value={profile.bio}
                                    onChange={handleChange}
                                    placeholder="Tell others about yourself..."
                                    maxLength={150}
                                    rows={4}
                                />

                                <small className="cm-character-count">
                                    {profile.bio.length}/150 characters
                                </small>
                            </div>

                            {success && (
                                <div className="cm-settings-success">
                                    {success}
                                </div>
                            )}

                            {error && (
                                <div className="cm-settings-error">
                                    {error}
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
                                    disabled={saving || !profile.username}
                                >
                                    <FiSave />

                                    {saving
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>
                    </>
                )}

            </div>

        </div>
    );
};

export default ProfileSettings;