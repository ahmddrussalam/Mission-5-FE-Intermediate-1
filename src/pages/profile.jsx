import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/footer.jsx'
import Navbar from '../components/navbar.jsx'
import InputField, { PhoneField } from '../components/inputField.jsx'
import { MAX_PHOTO_SIZE, readProfilePhoto, saveProfilePhoto } from '../data/profile.js'

function AccountSidebar({ active }) {
  return (
    <aside className="account-sidebar">
      <h1>Ubah Profil</h1>
      <p>Ubah data diri Anda</p>
      <nav>
        <Link className={active === 'profile' ? 'is-active' : ''} to="/profile">♙ &nbsp; Profil Saya</Link>
        <Link className={active === 'classes' ? 'is-active' : ''} to="/my-courses">▣ &nbsp; Kelas Saya</Link>
        <Link className={active === 'orders' ? 'is-active' : ''} to="/orders">♧ &nbsp; Pesanan Saya</Link>
      </nav>
    </aside>
  )
}

export default function Profile() {
  const [saved, setSaved] = useState(false)
  const [gender, setGender] = useState('Perempuan')
  const [countryCode, setCountryCode] = useState('+62')
  const [photo, setPhoto] = useState(readProfilePhoto)
  const [photoError, setPhotoError] = useState('')
  const photoInput = useRef(null)

  const handlePhotoChange = (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) return setPhotoError('File harus berupa gambar.')
    if (file.size > MAX_PHOTO_SIZE) return setPhotoError('Ukuran foto maksimal 2 MB.')
    const reader = new FileReader()
    reader.onload = () => {
      setPhoto(reader.result)
      setPhotoError('')
      saveProfilePhoto(reader.result)
    }
    reader.readAsDataURL(file)
  }
  return <>
    <Navbar />
    <main className="container profile-page">
      <AccountSidebar active="profile" />
      <form className="content-panel profile-form" onSubmit={(event) => { event.preventDefault(); setSaved(true) }}>
        <div className="profile-heading">
          <img src={photo} alt="Foto profil" />
          <div>
            <h2>Jennie Ruby Jane</h2>
            <p>rubyjane@gmail.com</p>
            <button type="button" onClick={() => photoInput.current.click()}>Ganti Foto Profil</button>
            <input ref={photoInput} type="file" accept="image/*" hidden onChange={handlePhotoChange} />
            {photoError && <p className="profile-photo-error" role="alert">{photoError}</p>}
          </div>
        </div>
        <div className="profile-fields">
          <label>Nama Lengkap<input required defaultValue="Jennie Ruby Jane" onChange={() => setSaved(false)} /></label>
          <label>E-Mail<input required type="email" defaultValue="rubyjane@gmail.com" onChange={() => setSaved(false)} /></label>
          <label>Jenis Kelamin<select value={gender} onChange={(event) => { setGender(event.target.value); setSaved(false) }}><option>Perempuan</option><option>Laki-laki</option></select></label>
          <PhoneField label="No. Hp" countryCode={countryCode} onCountryCodeChange={setCountryCode} defaultValue="81234567890" onChange={() => setSaved(false)} />
          <InputField label="Kata Sandi" type="password" defaultValue="howyoulikethat" onChange={() => setSaved(false)} />
          <InputField label="Konfirmasi Password" type="password" defaultValue="howyoulikethat" onChange={() => setSaved(false)} />
        </div>
        <button className="btn btn--primary" type="submit">Simpan</button>
        {saved && <span className="profile-saved" role="status">Data tersimpan</span>}
      </form>
    </main>
    <Footer />
  </>
}
