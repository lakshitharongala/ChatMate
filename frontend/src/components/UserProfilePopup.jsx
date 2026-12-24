import { useState, useEffect, useRef } from "react";
import { FiX, FiUser } from "react-icons/fi";
import "../styles/Settings.css";

const UserProfilePopup = ({ username, onClose }) => {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    }, []);

    useEffect(() => {

        const controller = new AbortController();

        const loadProfile = async () => {
            setLoading(true);
            setError("");
            setProfile(null);

            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/profile/${encodeURIComponent(username)}`,
                    {
                        credentials: "include",
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to load user profile");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setProfile(data);
                }

            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadProfile();

        return () => controller.abort();

    }, [username]);

    return (
        <dialog
            ref={dialogRef}
            className="cm-public-profile-popup"
            aria-label="User Profile"
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
        >

            <button
                type="button"
                className="cm-profile-close"
                onClick={onClose}
                aria-label="Close profile"
            >
                <FiX />
            </button>

            <div className="cm-public-profile-heading">
                <FiUser />
                <h2>User Profile</h2>
            </div>

            {loading ? (
                <p>Loading profile...</p>
            ) : error ? (
                <div className="cm-settings-error">
                    {error}
                </div>
            ) : profile && (
                <>
                    <div className="cm-profile-avatar">
                        {profile.username
                            ?.charAt(0)
                            ?.toUpperCase() || "U"}
                    </div>

                    <h2 className="cm-profile-name">
                        {profile.username}
                    </h2>

                    <div className="cm-public-status">
                        <span
                            className={`cm-status-dot ${
                                profile.online ? "online" : "offline"
                            }`}
                        />

                        {profile.online ? "Online" : "Offline"}
                    </div>

                    <div className="cm-public-bio">
                        <h3>About</h3>

                        <p>
                            {profile.bio || "No bio added yet."}
                        </p>
                    </div>
                </>
            )}

            <button
                type="button"
                className="cm-profile-close-button"
                onClick={onClose}
            >
                Close
            </button>

        </dialog>
    );
};

export default UserProfilePopup;