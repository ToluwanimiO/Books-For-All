import db from './index'
import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore'

export const createUserData = async (uid: string, data: any) => {
  const userRef = doc(db, 'users', uid)
  await setDoc(userRef, data, { merge: true })
}
export const updateUserProfile = (
  uid: string,
  payload: any
) => {
  const userRef = doc(db, "users", uid)

  return updateDoc(userRef, {
    ...payload,
    updated_at: serverTimestamp()
  })
}
export const getUserProfile = async (uid: string) => {
  const docRef = doc(db, 'users', uid)
  const docSnap = await getDoc(docRef)
  if (!docSnap.exists()) {
    throw new Error('User profile not found')
  }

  return docSnap.data()
}
export const getSchoolUsers = async () => {
  const q = query(collection(db, 'users'), where('role', '==', 'school'))
  const querySnapshot = await getDocs(q)
  const schoolUsers: unknown[] = []
  querySnapshot.forEach((doc) => {
    console.log(doc.id, ' => ', doc.data())
    schoolUsers.push(doc.data())
  })
  return schoolUsers
}
