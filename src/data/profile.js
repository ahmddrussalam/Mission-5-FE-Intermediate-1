import defaultPhoto from '../assets/avatars/user.png'

const PHOTO_KEY = 'videobelajar-profile-photo'
export const PHOTO_CHANGE_EVENT = 'videobelajar:profile-photo'
export const MAX_PHOTO_SIZE = 2 * 1024 * 1024

export function readProfilePhoto() {
  try {
    return localStorage.getItem(PHOTO_KEY) || defaultPhoto
  } catch {
    return defaultPhoto
  }
}

export function saveProfilePhoto(dataUrl) {
  try {
    localStorage.setItem(PHOTO_KEY, dataUrl)
  } catch {
    // Storage can be full or blocked; the photo still shows for this visit.
  }
  window.dispatchEvent(new CustomEvent(PHOTO_CHANGE_EVENT, { detail: dataUrl }))
}
