import React, { useState } from 'react';

// Data awal catatan
const initialNotes = [
  {
    id: 1,
    title: "Babel",
    body: "Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ menjadi sintaks yang didukung oleh JavaScript engine versi lama. Babel sering dipakai ketika kita menggunakan sintaks terbaru termasuk sintaks JSX.",
    archived: false,
    createdAt: '2022-04-14T04:27:34.572Z'
  },
  {
    id: 2,
    title: "React",
    body: "React adalah library JavaScript yang digunakan untuk membangun user interface, terutama untuk aplikasi web. React menggunakan konsep virtual DOM untuk meningkatkan performa aplikasi.",
    archived: false,
    createdAt: '2022-04-15T10:30:00.000Z'
  },
  {
    id: 3,
    title: "JavaScript ES6",
    body: "ES6 (ECMAScript 2015) memperkenalkan banyak fitur baru seperti arrow functions, destructuring, template literals, dan banyak lagi yang membuat JavaScript lebih modern dan powerful.",
    archived: true,
    createdAt: '2022-04-16T14:45:30.000Z'
  }
];

function App() {
  // State untuk menyimpan data catatan
  const [notes, setNotes] = useState(initialNotes);
  
  // State untuk form input
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  
  // State untuk pencarian
  const [searchKeyword, setSearchKeyword] = useState('');
  
  // Fungsi untuk menambahkan catatan baru
  const addNote = (e) => {
    e.preventDefault();
    
    if (title.trim() === '' || body.trim() === '') {
      alert('Judul dan isi catatan tidak boleh kosong!');
      return;
    }
    
    const newNote = {
      id: +new Date(), // Menggunakan timestamp sebagai ID unik
      title: title.trim(),
      body: body.trim(),
      archived: false,
      createdAt: new Date().toISOString()
    };
    
    setNotes([newNote, ...notes]);
    setTitle('');
    setBody('');
  };
  
  // Fungsi untuk menghapus catatan
  const deleteNote = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };
  
  // Fungsi untuk mengarsipkan/mengeluarkan dari arsip
  const toggleArchive = (id) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, archived: !note.archived }
        : note
    ));
  };
  
  // Fungsi untuk memformat tanggal
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Filter catatan berdasarkan pencarian
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );
  
  // Pisahkan catatan aktif dan arsip
  const activeNotes = filteredNotes.filter(note => !note.archived);
  const archivedNotes = filteredNotes.filter(note => note.archived);
  
  // Hitung karakter tersisa untuk judul
  const remainingChars = 50 - title.length;
  
  return (
    <div className="container">
      <header className="header">
        <h1>📝 Aplikasi Catatan Pribadi</h1>
        <p>Kelola catatan Anda dengan mudah dan efisien</p>
      </header>
      
      <main className="main-content">
        {/* Kriteria Opsional 1: Fitur Pencarian */}
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Cari catatan berdasarkan judul..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
        
        {/* Kriteria Utama 2: Form untuk Menambahkan Catatan */}
        <div className="form-section">
          <h2 className="form-title">➕ Tambah Catatan Baru</h2>
          <form onSubmit={addNote}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">
                Judul Catatan
              </label>
              <input
                type="text"
                id="title"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masukkan judul catatan..."
                maxLength={50}
              />
              {/* Kriteria Opsional 2: Limit Karakter */}
              <div className={`char-counter ${remainingChars < 10 ? 'warning' : ''}`}>
                {remainingChars} karakter tersisa
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="body">
                Isi Catatan
              </label>
              <textarea
                id="body"
                className="form-textarea"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Masukkan isi catatan..."
              />
            </div>
            
            <button type="submit" className="btn btn-primary">
              💾 Simpan Catatan
            </button>
          </form>
        </div>
        
        {/* Kriteria Utama 1: Menampilkan Daftar Catatan Aktif */}
        <div className="notes-section">
          <h2 className="section-title">
            📋 Catatan Aktif ({activeNotes.length})
          </h2>
          
          {/* Kriteria Utama 3: Conditional Rendering */}
          {activeNotes.length === 0 ? (
            <div className="empty-state">
              <h3>📝 Tidak ada catatan</h3>
              <p>
                {searchKeyword 
                  ? `Tidak ada catatan yang mengandung "${searchKeyword}"`
                  : 'Belum ada catatan yang dibuat. Silakan tambahkan catatan baru!'
                }
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {activeNotes.map(note => (
                <div key={note.id} className="note-card">
                  <h3 className="note-title">{note.title}</h3>
                  <p className="note-body">{note.body}</p>
                  <p className="note-date">
                    📅 Dibuat: {formatDate(note.createdAt)}
                  </p>
                  <div className="note-actions">
                    <button
                      onClick={() => toggleArchive(note.id)}
                      className="btn btn-warning"
                    >
                      📦 Arsipkan
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="btn btn-danger"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Kriteria Opsional 3: Fitur Arsip Catatan */}
        {archivedNotes.length > 0 && (
          <div className="notes-section">
            <h2 className="section-title">
              📦 Catatan Terarsip ({archivedNotes.length})
            </h2>
            <div className="notes-grid">
              {archivedNotes.map(note => (
                <div key={note.id} className="note-card">
                  <div className="archived-badge">TERARSIP</div>
                  <h3 className="note-title">{note.title}</h3>
                  <p className="note-body">{note.body}</p>
                  <p className="note-date">
                    📅 Dibuat: {formatDate(note.createdAt)}
                  </p>
                  <div className="note-actions">
                    <button
                      onClick={() => toggleArchive(note.id)}
                      className="btn btn-success"
                    >
                      📤 Keluarkan dari Arsip
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="btn btn-danger"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
