import { useEffect, useRef, useState } from 'react';
import api from '../api/axiosInstance';
import './UserForm.css';

function UserForm() {
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const fileInput = useRef(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await api.get('/users/profile');
        setProfile(response.data);
        setName(response.data.name ?? '');
        setPhone(response.data.phone ?? '');
      } catch (error) {
        setMessage({
          text: error.response?.data?.error || 'A profil betöltése nem sikerült.',
          type: 'error',
        });
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage({ text: '', type: '' });

    if (!name.trim()) {
      setMessage({ text: 'A név megadása kötelező.', type: 'error' });
      return;
    }

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('phone', phone);
    if (profileImage) {
      formData.append('profilkep', profileImage);
    }

    setSaving(true);
    try {
      const response = await api.put('/users/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProfile(response.data);
      setName(response.data.name ?? '');
      setPhone(response.data.phone ?? '');
      setProfileImage(null);
      if (fileInput.current) {
        fileInput.current.value = '';
      }
      setEditing(false);
      setMessage({ text: 'A profil sikeresen frissült.', type: 'success' });
    } catch (error) {
      setMessage({
        text: error.response?.data?.error || 'A profil frissítése nem sikerült.',
        type: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  const imageUrl = profile?.profileimage
    ? `${api.defaults.baseURL}/images/${encodeURIComponent(profile.profileimage)}`
    : null;

  const cancelEditing = () => {
    setName(profile.name ?? '');
    setPhone(profile.phone ?? '');
    setProfileImage(null);
    if (fileInput.current) {
      fileInput.current.value = '';
    }
    setEditing(false);
    setMessage({ text: '', type: '' });
  };

  return (
    <main className="profile-page">
      <h1 className="profile-page-title">Felhasználói profil</h1>

      {message.text && !editing && (
        <div className={`alert alert-${message.type}`} role="status">
          {message.text}
        </div>
      )}

      {loading ? (
        <p role="status">A profil betöltése...</p>
      ) : profile ? (
        <section className="profile-card" aria-label="Profil megjelenítése">
          <div className="profile-card-header">
            {imageUrl ? (
              <img className="profile-avatar" src={imageUrl} alt={`${profile.name} profilképe`} />
            ) : (
              <div className="profile-avatar profile-avatar-initial" aria-hidden="true">
                {profile.name?.trim().charAt(0).toUpperCase() || '?'}
              </div>
            )}
            <div className="profile-identity">
              <h2>{profile.name}</h2>
              <p>{profile.email}</p>
            </div>
            <button
              className="profile-edit-button"
              type="button"
              onClick={() => {
                setMessage({ text: '', type: '' });
                setEditing(true);
              }}
            >
              Szerkesztés
            </button>
          </div>
          <div className="profile-card-details">
            <span>Telefonszám:</span>
            <strong>{profile.phone || 'Nincs megadva'}</strong>
          </div>
        </section>
      ) : null}

      {editing && profile && (
        <div className="profile-modal-backdrop">
          <section
            className="profile-editor"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-editor-title"
          >
            <header className="profile-editor-header">
              {imageUrl ? (
                <img className="profile-editor-avatar" src={imageUrl} alt="" />
              ) : (
                <div className="profile-editor-avatar profile-editor-avatar-placeholder" aria-hidden="true">
                  {profile.name?.trim().charAt(0).toUpperCase() || '?'}
                </div>
              )}
              <div>
                <h2 id="profile-editor-title">{profile.name}</h2>
                <p>{profile.email}</p>
              </div>
            </header>

            <form className="profile-editor-form" onSubmit={handleSubmit}>
              <div className="field-group">
                <label className="field-label" htmlFor="profile-name">Név *</label>
                <input
                  className="form-input"
                  id="profile-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="profile-phone">Telefonszám</label>
                <input
                  className="form-input"
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="profile-image">Új profilkép</label>
                <input
                  ref={fileInput}
                  className="form-input profile-file-input"
                  id="profile-image"
                  name="profilkep"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setProfileImage(event.target.files?.[0] ?? null)}
                />
                <small>JPG, PNG vagy WEBP, legfeljebb 2 MB</small>
                {profileImage && <span>{profileImage.name}</span>}
              </div>

              {message.text && (
                <div className={`alert alert-${message.type}`} role="alert">
                  {message.text}
                </div>
              )}

              <footer className="profile-editor-actions">
                <button className="profile-cancel-button" type="button" onClick={cancelEditing} disabled={saving}>
                  Mégse
                </button>
                <button className="profile-save-button" type="submit" disabled={saving}>
                  {saving ? 'Mentés...' : 'Mentés'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default UserForm;
