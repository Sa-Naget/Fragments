import { useState, useEffect } from 'react';
import { apiGet, apiPost, apiPut, apiDelete } from '../../lib/api';
import AdminFormModal from './AdminFormModal';

export default function CharacterTab() {
  const [characters, setCharacters] = useState([]);
  const [aus, setAus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const loadCharacters = async () => {
    setLoading(true);
    try {
      const data = await apiGet('/characters.php');
      setCharacters(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadAUs = async () => {
    try {
      const data = await apiGet('/aus.php');
      setAus(data || []);
    } catch {
      setAus([]);
    }
  };

  // Fetch characters and AUs on mount
  useEffect(() => {
    const loadInitialData = async () => {
      await Promise.resolve();
      await Promise.all([loadCharacters(), loadAUs()]);
    };

    void loadInitialData();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ au_ids: [] });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = async (character) => {
    setEditingId(character.id);
    setFormError(null);

    try {
      const fullCharacter = await apiGet(`/characters.php?slug=${character.slug}`);
      const auIds = (fullCharacter.aus || []).map((au) => au.id);
      setFormData({ ...character, au_ids: auIds });
    } catch {
      setFormData({ ...character, au_ids: [] });
    }

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({});
    setEditingId(null);
    setFormError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      if (editingId) {
        await apiPut(`/characters.php?id=${editingId}`, formData);
      } else {
        await apiPost(`/characters.php`, formData);
      }

      await loadCharacters();
      closeModal();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this character? This cannot be undone.')) return;

    try {
      await apiDelete(`/characters.php?id=${id}`);
      await loadCharacters();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p>Loading characters…</p>;
  }

  if (error) {
    return <p style={{ color: '#c55' }}>Error: {error}</p>;
  }

  const characterFields = [
    // Left page — identity & core record fields
    { name: 'name', label: 'Name', placeholder: 'Full name', page: 'left' },
    { name: 'slug', label: 'Slug', placeholder: 'character-slug', page: 'left' },
    { name: 'avatar', label: 'Avatar URL', placeholder: 'https://...', page: 'left' },
    { name: 'generation', label: 'Generation', page: 'left' },
    { name: 'status', label: 'Status', type: 'select', options: ['Alive', 'Death'], page: 'left' },
    { name: 'family_name', label: 'Family Name', page: 'left' },
    { name: 'branding', label: 'Branding', page: 'left' },
    { name: 'fate_number', label: 'Fate Number', placeholder: '181219-0110', page: 'left' },
    { name: 'age', label: 'Age', page: 'left' },
    { name: 'birthplace', label: 'Birthplace', page: 'left' },

    // Right page — vitals, tags/skills/tools, bio, AU assignment
    { name: 'current_residence', label: 'Current Residence', page: 'right' },
    { name: 'hair_color', label: 'Hair Colour', page: 'right' },
    { name: 'highlight', label: 'Highlight', page: 'right' },
    { name: 'eye_color', label: 'Eye Colour', page: 'right' },
    { name: 'height', label: 'Height', placeholder: '184 cm', page: 'right' },
    { name: 'tags', label: 'Tags', type: 'tags', placeholder: 'Type and press Enter…', page: 'right' },
    { name: 'skills', label: 'Skills / Abilities', type: 'tags', placeholder: 'Type and press Enter…', page: 'right' },
    { name: 'tools', label: 'Tools', type: 'tags', placeholder: 'Type and press Enter…', page: 'right' },
    { name: 'short_bio', label: 'Biography', placeholder: 'Short biography', type: 'textarea', page: 'right' },
    { name: 'au_ids', label: 'Filed Under (AUs)', type: 'auChecklist', options: aus, page: 'right' },
  ];

  return (
    <div>
      {/* List header with + button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
      }}>
        <h3 style={{
          fontSize: '0.75rem',
          margin: '0',
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          opacity: '0.6',
        }}>
          Existing records
        </h3>
        <button
          onClick={openAddModal}
          style={{
            background: 'var(--text-on-dark)',
            color: 'var(--surface)',
            border: 'none',
            width: '32px',
            height: '32px',
            borderRadius: '2px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '500',
          }}
        >
          +
        </button>
      </div>

      {/* Characters table */}
      {characters.length > 0 ? (
        <div className="admin-table-shell">
          {/* Table header */}
          <div className="admin-table-grid admin-table-grid--characters" style={{
            display: 'grid',
            gridTemplateColumns: '60px 2fr 1fr 1fr auto',
            gap: '1rem',
            padding: '1rem',
            background: 'var(--surface-muted)',
            borderBottom: '1px solid var(--border)',
            fontSize: '0.85rem',
            fontWeight: '500',
            opacity: '0.6',
          }}>
            <div></div>
            <div>Name</div>
            <div>Slug</div>
            <div>Generation</div>
            <div>Actions</div>
          </div>

          {/* Table rows */}
          {characters.map((char) => (
            <div
              key={char.id}
              className="admin-table-grid admin-table-grid--characters"
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 2fr 1fr 1fr auto',
                gap: '1rem',
                padding: '1rem',
                borderBottom: '1px solid var(--border)',
                alignItems: 'center',
              }}
            >
              {/* Avatar placeholder */}
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '4px',
                background: 'var(--surface-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                opacity: '0.5',
                overflow: 'hidden',
              }}>
                {char.avatar ? (
                  <img src={char.avatar} alt={char.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  'Image'
                )}
              </div>

              {/* Name */}
              <div>
                <p style={{ margin: '0', fontWeight: '500' }}>{char.name}</p>
              </div>

              {/* Slug */}
              <div style={{ fontSize: '0.9rem', opacity: '0.7' }}>{char.slug}</div>

              {/* Generation */}
              <div style={{ fontSize: '0.9rem', opacity: '0.7' }}>{char.generation || '—'}</div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => openEditModal(char)}
                  style={{
                    background: 'none',
                    border: '0.5px solid var(--border)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '2px',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    color: 'var(--text-on-dark)',
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(char.id)}
                  style={{
                    background: 'none',
                    border: '0.5px solid var(--border)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '2px',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    color: '#a33',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ opacity: '0.6', fontStyle: 'italic' }}>No characters yet. Click the + button to add one.</p>
      )}

      {/* Modal form */}
      <AdminFormModal
        isOpen={showModal}
        onClose={closeModal}
        title={editingId ? 'Edit Character' : 'New Character'}
        fields={characterFields}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        isSubmitting={submitting}
        error={formError}
        submitButtonText={editingId ? 'Update' : 'Add Character'}
      />
    </div>
  );
}
