import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "John Smith",
    email: "johnsmith@gmail.com",
    phone: "+91 9876543210",
    location: "Coimbatore, Tamil Nadu",
    jobTitle: "Frontend Developer",
    about: "Passionate developer interested in building modern web applications.",

  });

  const [photo, setPhoto] = useState(null);

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("https://online-resume-builder-backend.onrender.com/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Failed to load profile");
          return;
        }

        setProfile({
          fullName: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          location: data.user.location || "",
          jobTitle: data.user.jobTitle || "",
          about: data.user.about || "",
        });
        setPhoto(data.user.profilePhoto || null);
      } catch (error) {
        console.error("Profile fetch error:", error);
      }
    };

    fetchProfile();
  }, []);
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image!");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be below 2 MB!");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://online-resume-builder-backend.onrender.com/api/profile/photo",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              profilePhoto: reader.result,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Photo upload failed!");
          return;
        }

        setPhoto(data.profilePhoto);
        alert("Profile photo updated successfully!");

      } catch (error) {
        console.error("Photo upload error:", error);
        alert("Something went wrong!");
      }
    };

    reader.readAsDataURL(file);
  };
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("https://online-resume-builder-backend.onrender.com/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: profile.fullName,
          email: profile.email,
          phone: profile.phone,
          location: profile.location,
          jobTitle: profile.jobTitle,
          about: profile.about,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Profile update failed!");
        return;
      }

      // Update localStorage user details
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          name: data.user.name,
          email: data.user.email,
        })
      );

      // Update profile state
      setProfile({
        fullName: data.user.name,
        email: data.user.email,
        phone: data.user.phone || "",
        location: data.user.location || "",
        jobTitle: data.user.jobTitle || "",
        about: data.user.about || "",
      });

      setIsEditing(false);
      alert("Profile updated successfully!");

    } catch (error) {
      console.error("Profile update error:", error);
      alert("Error: " + error.message);
    }
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };
  const handlePasswordSave = async (e) => {
    e.preventDefault();

    if (!password.current || !password.newPassword || !password.confirm) {
      alert("Please fill all password fields.");
      return;
    }

    if (password.newPassword.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      alert("New passwords do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://online-resume-builder-backend.onrender.com/api/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword: password.current,
            newPassword: password.newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Password update failed!");
        return;
      }

      alert(data.message);

      setPassword({
        current: "",
        newPassword: "",
        confirm: "",
      });

    } catch (error) {
      console.error("Password update error:", error);
      alert("Something went wrong!");
    }
  };
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="profile-content">

        <div className="profile-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal information and account settings.</p>
          </div>
        </div>

        {/* Profile Information */}

        <section className="profile-card">

          <div className="profile-card-header">
            <div>
              <h2>Personal Information</h2>
              <p>Update your profile details.</p>
            </div>

            {!isEditing && (
              <button
                className="profile-edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-photo-section">

            <div className="profile-avatar">
              {photo ? (
                <img src={photo} alt="Profile" />
              ) : (
                <span>
                  {profile.fullName
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
              )}
            </div>

            <div>
              <h3>{profile.fullName}</h3>
              <p>{profile.jobTitle}</p>

              {isEditing && (
                <label className="upload-photo-btn">
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    hidden
                  />
                </label>
              )}
            </div>

          </div>

          <div className="profile-form">

            <div className="profile-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={profile.location}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-form-group full-width">
              <label>Job Title</label>
              <input
                type="text"
                name="jobTitle"
                value={profile.jobTitle}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-form-group full-width">
              <label>About Me</label>
              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                disabled={!isEditing}
                rows="4"
              />
            </div>

          </div>

          {isEditing && (
            <div className="profile-form-actions">
              <button
                className="profile-cancel-btn"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>

              <button
                className="profile-save-btn"
                onClick={handleSave}
              >
                Save Changes
              </button>
            </div>
          )}

        </section>

        {/* Change Password */}

        <section className="profile-card password-card">

          <div className="profile-card-header">
            <div>
              <h2>Change Password</h2>
              <p>Update your account password.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSave}>

            <div className="profile-form">

              <div className="profile-form-group full-width">
                <label>Current Password</label>
                <input
                  type="password"
                  name="current"
                  placeholder="Enter current password"
                  value={password.current}
                  onChange={handlePasswordChange}
                />
              </div>

              <div className="profile-form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Enter new password"
                  value={password.newPassword}
                  onChange={handlePasswordChange}
                />
              </div>

              <div className="profile-form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirm"
                  placeholder="Confirm new password"
                  value={password.confirm}
                  onChange={handlePasswordChange}
                />
              </div>

            </div>

            <button type="submit" className="profile-save-btn">
              Update Password
            </button>

          </form>

        </section>

      </main>
    </div>
  );
}

export default Profile;