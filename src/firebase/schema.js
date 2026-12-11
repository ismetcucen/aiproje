import { doc, collection, addDoc, setDoc, getDoc, getDocs, updateDoc, query, where, orderBy, serverTimestamp, Timestamp, writeBatch, limit, deleteDoc, onSnapshot, increment } from 'firebase/firestore'
import { db, storage } from './config'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { generateCurriculumList } from '../data/defaultCurriculum'

export const ROLES = { STUDENT: 'student', TEACHER: 'teacher', ADMIN: 'admin' }
export const CLASS_LEVELS = { ILKOKUL: 'ilkokul', ORTAOKUL: 'ortaokul', LISE: 'lise' }
export const CONTENT_TYPES = { TEXT: 'text', CODE: 'code', PROJECT: 'project', PRESENTATION: 'presentation' }
export const AI_PURPOSES = { IDEA: 'idea', HELP: 'help', REWRITE: 'rewrite', EXAMPLE: 'example' }

export async function createUserProfile(uid, { fullName, email, role, classLevel, schoolCode, gradeNumber }) {
  await setDoc(doc(db, 'users', uid), {
    fullName, email, role,
    classLevel:  classLevel  || null,
    gradeNumber: gradeNumber || null,
    schoolCode,
    files: files || [],
    createdAt: serverTimestamp(),
    isActive:  true,
  })
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null;
  const data = { id: snap.id, uid: snap.id, ...snap.data() };
  if (!data.section && data.role === ROLES.STUDENT) {
    try {
      const csSnap = await getDocs(query(collection(db, 'class_students'), where('userId', '==', uid)));
      if (!csSnap.empty) {
        const classId = csSnap.docs[0].data().classId;
        const cSnap = await getDoc(doc(db, 'classes', classId));
        if (cSnap.exists()) {
          data.section = cSnap.data().section;
          data.className = cSnap.data().name;
          data.classId = classId;
        }
      }
    } catch (e) {
      // ignore
    }
  }
  return data;
}

export async function getStudentsBySchool(schoolCode) {
  const constraints = [where('role', '==', ROLES.STUDENT)]
  if (schoolCode) constraints.push(where('schoolCode', '==', schoolCode))
  const q = query(collection(db, 'users'), ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function createAssignment({ title, description, classLevel, gradeNumbers, contentTypes, dueDate, createdBy, schoolCode, aiAssisted }) {
  const ref = await addDoc(collection(db, 'assignments'), {
    title, description, classLevel,
    gradeNumbers:  gradeNumbers  || [],
    contentTypes:  contentTypes  || Object.values(CONTENT_TYPES),
    dueDate:       dueDate ? Timestamp.fromDate(dueDate) : null,
    createdBy, schoolCode,
    aiAssisted: aiAssisted || false,
    isActive:   true,
    createdAt:  serverTimestamp(),
  })
  return ref.id
}

export async function getAssignmentsForStudent({ classLevel, schoolCode, gradeNumber }) {
  const q = query(
    collection(db, 'assignments'), 
    where('schoolCode', '==', schoolCode), 
    where('isActive', '==', true),
    // Removed orderBy to prevent Firestore index requirements, sorting will happen client-side
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => {
    const levelMatch = a.classLevel === 'all' || a.classLevel === classLevel
    const gradeMatch = !a.gradeNumbers || a.gradeNumbers.length === 0 || a.gradeNumbers.includes(Number(gradeNumber))
    return levelMatch && gradeMatch
  })
}

export async function getAssignmentsByTeacher(teacherUid) {
  const q = query(collection(db, 'assignments'), where('createdBy', '==', teacherUid), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function createSubmission({ userId, assignmentId, content, contentType, aiUsed, aiNotes, schoolCode, files }) {
  const ref = await addDoc(collection(db, 'submissions'), {
    userId, assignmentId, content, contentType,
    aiUsed:    aiUsed   || false,
    aiNotes:   aiNotes  || null,
    schoolCode,
    files:     files    || [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    score: null, feedback: null,
  })
  return ref.id
}

export async function updateSubmission(submissionId, { content, aiUsed, aiNotes, files }) {
  await updateDoc(doc(db, 'submissions', submissionId), { 
    content, 
    aiUsed: aiUsed || false, 
    aiNotes: aiNotes || null, 
    files: files || [],
    updatedAt: serverTimestamp() 
  })
}

export async function getSubmissionsByStudent(userId) {
  const q = query(collection(db, 'submissions'), where('userId', '==', userId))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
}

export async function getSubmissionsByAssignment(assignmentId) {
  const q = query(collection(db, 'submissions'), where('assignmentId', '==', assignmentId))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
}

export async function getSubmissionsBySchool(schoolCode) {
  const constraints = []
  if (schoolCode) constraints.push(where('schoolCode', '==', schoolCode))
  const q = query(collection(db, 'submissions'), ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
}

export async function upsertFeedback({ submissionId, teacherId, comment, score, isShowcase }) {
  await updateDoc(doc(db, 'submissions', submissionId), { score, feedback: comment, feedbackBy: teacherId, feedbackAt: serverTimestamp(), isShowcase: isShowcase || false })
  await addDoc(collection(db, 'feedbacks'), { submissionId, teacherId, comment, score, createdAt: serverTimestamp() })
}

export async function logAiInteraction({ userId, assignmentId, inputText, outputText, purpose }) {
  await addDoc(collection(db, 'ai_logs'), { userId, assignmentId, inputText, outputText, purpose, createdAt: serverTimestamp() })
}

export async function buildPortfolio(userId) {
  const submissions = await getSubmissionsByStudent(userId)
  if (submissions.length === 0) return []
  const assignmentIds = [...new Set(submissions.map(s => s.assignmentId))]
  const assignmentMap = {}
  await Promise.all(assignmentIds.map(async (aid) => {
    const snap = await getDoc(doc(db, 'assignments', aid))
    if (snap.exists()) assignmentMap[aid] = { id: snap.id, ...snap.data() }
  }))
  return submissions.map(sub => ({ ...sub, assignment: assignmentMap[sub.assignmentId] || null }))
}

export async function seedCurriculum() {
  const q = query(collection(db, 'curriculum'), limit(1))
  const snap = await getDocs(q)
  
  // Sadece sürüm kontrolü yap
  const versionRef = doc(db, 'curriculum_metadata', 'version_v2');
  const versionSnap = await getDoc(versionRef);
  
  if (versionSnap.exists()) return; // Zaten v2 yüklenmiş
  
  const list = generateCurriculumList()
  const batch = writeBatch(db)
  
  list.forEach(c => {
    const docRef = doc(db, 'curriculum', `grade_${c.gradeNumber}_week_${c.week}`)
    batch.set(docRef, c)
  })
  
  await batch.commit()
  await setDoc(versionRef, { installed: true });
}

export async function getCurriculum(gradeNumber) {
  const q = query(
    collection(db, 'curriculum'), 
    where('gradeNumber', '==', Number(gradeNumber))
  )
  const snap = await getDocs(q)
  const list = snap.docs.map(d => ({ id: d.id, ...d.data() }))
  return list.sort((a, b) => (Number(a.week) || 0) - (Number(b.week) || 0))
}

export async function updateCurriculumWeek(gradeNumber, weekNumber, data) {
  const docRef = doc(db, 'curriculum', `grade_${gradeNumber}_week_${weekNumber}`)
  await updateDoc(docRef, {
    title: data.title,
    description: data.description,
    contentType: data.contentType,
    updatedAt: serverTimestamp()
  })
}

export async function assignCurriculumWeek({ gradeNumber, week, schoolCode, createdBy }) {
  const docRef = doc(db, 'curriculum', `grade_${gradeNumber}_week_${week}`)
  const snap = await getDoc(docRef)
  if (!snap.exists()) throw new Error('Müfredat haftası bulunamadı.')
  const curr = snap.data()
  
  let classLevel = 'ortaokul'
  if (gradeNumber <= 4) classLevel = 'ilkokul'
  else if (gradeNumber >= 9) classLevel = 'lise'
  
  const assignmentId = await createAssignment({
    title: `[Sınıf ${gradeNumber} · Hafta ${week}] ${curr.title}`,
    description: curr.description,
    classLevel,
    gradeNumbers: [Number(gradeNumber)],
    contentTypes: [curr.contentType || 'text'],
    dueDate: null,
    createdBy,
    schoolCode,
    aiAssisted: true
  })
  
  return assignmentId
}

// ─── SINIFLAR ────────────────────────────────

export async function createClass({ grade, section, schoolCode, teacherId }) {
  const ref = await addDoc(collection(db, 'classes'), {
    grade,       // "3", "4" ... "10"
    section,     // "A", "B", "C"
    name:        `${grade}/${section}`,
    schoolCode,
    teacherId:   teacherId || null,
    createdAt:   serverTimestamp(),
    isActive:    true,
  })
  return ref.id
}

export async function getClassesBySchool(schoolCode) {
  const code = schoolCode || 'OHEP'
  const q = query(
    collection(db, 'classes'),
    where('schoolCode', '==', code),
    where('isActive', '==', true)
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function addStudentToClass(classId, userId) {
  await setDoc(doc(db, 'class_students', `${classId}_${userId}`), {
    classId,
    userId,
    joinedAt: serverTimestamp(),
  })
}

export async function getStudentsByClass(classId) {
  const q = query(
    collection(db, 'class_students'),
    where('classId', '==', classId)
  )
  const snap = await getDocs(q)
  const studentIds = snap.docs.map(d => d.data().userId)
  if (studentIds.length === 0) return []
  const students = await Promise.all(
    studentIds.map(async (uid) => {
      const s = await getDoc(doc(db, 'users', uid))
      return s.exists() ? { id: s.id, ...s.data() } : null
    })
  )
  return students.filter(Boolean)
}

export async function removeStudentFromClass(classId, userId) {
  await updateDoc(doc(db, 'class_students', `${classId}_${userId}`), {
    removedAt: serverTimestamp(),
  })
}

// ─── HAFTALIK MÜFREDAT ATAMA ─────────────────

export async function assignWeekToClass({ classId, schoolCode, grade, week, title, description, activity, assignedBy }) {
  const ref = await addDoc(collection(db, 'assignments'), {
    title,
    description,
    activity,
    classLevel:   'all',
    gradeNumbers: [Number(grade)],
    contentTypes: ['text', 'project'],
    dueDate:      null,
    createdBy:    assignedBy,
    schoolCode,
    classId,
    week:         Number(week),
    grade,
    aiAssisted:   false,
    isActive:     true,
    isCurriculum: true,
    createdAt:    serverTimestamp(),
  })
  return ref.id
}

export async function getAssignmentsByClass(classId) {
  const q = query(
    collection(db, 'assignments'),
    where('classId', '==', classId),
    where('isActive', '==', true)
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.week || 0) - (b.week || 0))
}



// ─── STORAGE ───────────────────────────────────────────────────

export async function uploadFile(userId, file, onProgress) {
  if (!file) return null;
  const fileName = `${Date.now()}_${file.name}`;
  const storageRef = ref(storage, `submissions/${userId}/${fileName}`);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => {
        reject(error);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve({ url: downloadURL, name: file.name, type: file.type });
      }
    );
  });
}


export async function getPublicPortfolio(userId) {
  const userDoc = await getDoc(doc(db, 'users', userId));
  if (!userDoc.exists()) return null;
  const userData = userDoc.data();
  // if (!userData.publicPortfolio) return null; // Make everything public for now

  const [submissions, liveAnswers] = await Promise.all([
    getSubmissionsByStudent(userId),
    getStudentLiveAnswers(userId)
  ]);
  
  // Fetch assignment details for each submission so parents can see the task title
  const populatedSubmissions = await Promise.all(submissions.map(async (sub) => {
    let assignment = null;
    if (sub.assignmentId) {
      const aDoc = await getDoc(doc(db, 'assignments', sub.assignmentId));
      if (aDoc.exists()) assignment = aDoc.data();
    }
    return { ...sub, assignment };
  }));
  
  // Velilerin, henüz notlanmamış olsa bile öğrencilerin görevlerini ve cevaplarını görebilmesi için filtreyi kaldırdık.
  return {
    student: { 
      fullName: userData.fullName, 
      gradeNumber: userData.gradeNumber, 
      section: userData.section || '',
      badges: userData.badges || [] 
    },
    submissions: populatedSubmissions,
    liveAnswers: liveAnswers || []
  };
}


// ─── YOKLAMA (ATTENDANCE) ──────────────────────────────────────

export async function logAttendance(userId) {
  if (!userId) return;
  const today = new Date();
  // YYYY-MM-DD
  const dateStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    loginDates: arrayUnion(dateStr)
  }).catch(() => {
    // maybe field doesn't exist yet, arrayUnion still works if doc exists.
  });
}

export async function deleteClass(classId) {
  await deleteDoc(doc(db, 'classes', classId))
}

export async function updateClass(classId, data) {
  await updateDoc(doc(db, 'classes', classId), {
    ...data,
    updatedAt: serverTimestamp()
  })
}

export async function deleteUser(userId) {
  // Hard delete a user
  await deleteDoc(doc(db, 'users', userId))
}

export async function updateUser(userId, data) {
  await updateDoc(doc(db, 'users', userId), {
    ...data,
    updatedAt: serverTimestamp()
  })
}

export async function forceRemoveStudentFromClass(classId, userId) {
  // Hard delete the association instead of soft delete
  await deleteDoc(doc(db, 'class_students', `${classId}_${userId}`))
}

// --- NOTIFICATIONS ---
export async function createNotification(userId, { title, message, type, link }) {
  await addDoc(collection(db, 'notifications'), {
    userId,
    title,
    message,
    type: type || 'general',
    link: link || null,
    isRead: false,
    createdAt: serverTimestamp()
  })
}

export async function markNotificationAsRead(notifId) {
  await updateDoc(doc(db, 'notifications', notifId), { isRead: true })
}

export async function getUserNotifications(userId) {
  const q = query(
    collection(db, 'notifications'), 
    where('userId', '==', userId), 
    orderBy('createdAt', 'desc'), 
    limit(20)
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export function listenUserNotifications(userId, callback) {
  
  const q = query(
    collection(db, 'notifications'), 
    where('userId', '==', userId), 
    orderBy('createdAt', 'desc'), 
    limit(20)
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  })
}

// --- SCHOOL SETTINGS ---
export async function getSchoolSettings(schoolCode) {
  const snap = await getDoc(doc(db, 'school_settings', schoolCode));
  if (snap.exists()) return snap.data();
  return { codingModuleEnabled: true, aiAssistantEnabled: true };
}

export async function updateSchoolSettings(schoolCode, data) {
  await setDoc(doc(db, 'school_settings', schoolCode), data, { merge: true });
}

export async function createTubitakProject(data) {
  return await addDoc(collection(db, 'tubitak_projects'), {
    ...data,
    createdAt: serverTimestamp()
  });
}

export async function getTubitakProjects() {
  const q = query(collection(db, 'tubitak_projects'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function deleteTubitakProject(id) {
  await deleteDoc(doc(db, 'tubitak_projects', id));
}

export async function updateTubitakProject(id, data) {
  await updateDoc(doc(db, 'tubitak_projects', id), data);
}

export async function createEvent({ userId, title, description, eventDate }) {
  return await addDoc(collection(db, 'events'), {
    userId,
    title,
    description,
    eventDate: new Date(eventDate),
    notified: false,
    createdAt: serverTimestamp()
  });
}

export async function getUserEvents(userId) {
  const q = query(collection(db, 'events'), where('userId', '==', userId));
  const snap = await getDocs(q);
  const events = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return events.sort((a, b) => {
    const dA = a.eventDate?.toDate ? a.eventDate.toDate() : new Date(a.eventDate);
    const dB = b.eventDate?.toDate ? b.eventDate.toDate() : new Date(b.eventDate);
    return dA - dB;
  });
}

export async function deleteEvent(eventId) {
  await deleteDoc(doc(db, 'events', eventId));
}

export async function markEventAsNotified(eventId) {
  await updateDoc(doc(db, 'events', eventId), { notified: true });
}

export async function createAnnouncement({ message, targetRole, createdBy }) {
  return await addDoc(collection(db, 'announcements'), {
    message,
    targetRole, // 'all', 'student', 'teacher'
    createdBy,
    createdAt: serverTimestamp()
  });
}

export async function getLatestAnnouncements(targetRole = 'all') {
  const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(5));
  const snap = await getDocs(q);
  const allAnnouncements = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // If we are explicitly asking for 'admin', return all of them so admin sees everything
  if (targetRole === 'admin') return allAnnouncements;
  
  // Otherwise filter properly
  return allAnnouncements.filter(a => a.targetRole === 'all' || a.targetRole === targetRole);
}

export async function deleteAllAnnouncements() {
  const q = query(collection(db, 'announcements'))
  const snapshot = await getDocs(q)
  const batch = writeBatch(db)
  snapshot.docs.forEach(doc => {
    batch.delete(doc.ref)
  })
  await batch.commit()
}

export async function deleteAnnouncement(id) {
  await deleteDoc(doc(db, 'announcements', id));
}

export async function awardXP(userId, xpAmount, reason) {
  const userRef = doc(db, 'users', userId);
  const snap = await getDoc(userRef);
  if (snap.exists()) {
    const currentXP = snap.data().xp || 0;
    await updateDoc(userRef, { xp: currentXP + xpAmount });
    
    // Create an XP log document for history
    await addDoc(collection(db, 'xp_logs'), {
      userId,
      xpAmount,
      reason,
      createdAt: serverTimestamp()
    });
  }
}

export async function getLeaderboard(schoolCode) {
  const q = query(collection(db, 'users'), where('schoolCode', '==', schoolCode), where('role', '==', 'student'));
  const snap = await getDocs(q);
  const students = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return students.sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 10);
}

// ─── Q&A (Soru-Cevap) ──────────────────────────────────────────

export async function askQuestion({ studentId, teacherId, question, studentName }) {
  return await addDoc(collection(db, 'qna'), {
    studentId,
    teacherId,
    question,
    studentName,
    answer: null,
    isAnswered: false,
    createdAt: serverTimestamp()
  });
}

export async function answerQuestion(qnaId, answer, teacherName) {
  const qRef = doc(db, 'qna', qnaId);
  await updateDoc(qRef, {
    answer,
    answeredBy: teacherName,
    isAnswered: true,
    answeredAt: serverTimestamp()
  });
}

export async function getQnaByStudent(studentId) {
  const q = query(collection(db, 'qna'), where('studentId', '==', studentId));
  const snap = await getDocs(q);
  const items = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return items.sort((a, b) => {
    const dA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date();
    const dB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date();
    return dB - dA; // desc
  });
}

export async function getQnaForTeacher(teacherId) {
  const q = query(collection(db, 'qna'), where('teacherId', '==', teacherId));
  const snap = await getDocs(q);
  const items = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return items.sort((a, b) => {
    const dA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date();
    const dB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date();
    return dB - dA; // desc
  });
}

// ─── BADGES ───────────────────────────────────────────────────

export const BADGES = {
  FIRST_STEP: { id: 'first_step', icon: '🥉', title: 'İlk Adım', desc: 'Sisteme ilk görevini başarıyla teslim ettin!' },
  SPEED_DEMON: { id: 'speed_demon', icon: '🚀', title: 'Hız Canavarı', desc: 'Görevini verildiği gün tamamladın!' },
  STAR_STUDENT: { id: 'star_student', icon: '⭐', title: 'Yıldız Öğrenci', desc: '100 XP barajını aştın!' },
  AI_MASTER: { id: 'ai_master', icon: '🧠', title: 'Yapay Zeka Uzmanı', desc: 'Yapay zekayı projelerinde etkili kullandın.' }
};

export async function awardBadge(userId, badgeId) {
  const userRef = doc(db, 'users', userId);
  const snap = await getDoc(userRef);
  if (snap.exists()) {
    const currentBadges = snap.data().badges || [];
    if (!currentBadges.includes(badgeId)) {
      await updateDoc(userRef, { badges: arrayUnion(badgeId) });
      return true; // Newly awarded
    }
  }
  return false;
}

// ─── SHOWCASE ─────────────────────────────────────────────────

export async function getShowcaseSubmissions(schoolCode) {
  const q = query(collection(db, 'submissions'), where('schoolCode', '==', schoolCode), where('isShowcase', '==', true));
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// ─── LIVE CHAT (Anlık Mesajlaşma) ──────────────────────────────────────────

export async function sendChatMessage({ senderId, receiverId, schoolCode, text, senderName, senderRole }) {
  // To identify the chat uniquely between student and school/teacher
  // We'll store messages globally but query by studentId since it's a 1-to-1 between student and admin
  return await addDoc(collection(db, 'messages'), {
    senderId,
    receiverId, 
    schoolCode, // to allow any teacher in the school to see it
    text,
    senderName,
    senderRole, // 'student' or 'teacher'
    isRead: false,
    createdAt: serverTimestamp()
  });
}

export function listenChatMessages(studentId, callback) {
  const q = query(
    collection(db, 'messages'),
     
    // Wait, let's just query by a chatRoomId: studentId
    where('chatRoomId', '==', studentId),
    orderBy('createdAt', 'asc')
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
}

export async function sendChatMsg({ chatRoomId, senderId, text, senderName, senderRole, schoolCode }) {
  return await addDoc(collection(db, 'messages'), {
    chatRoomId, // The student's UID represents the room
    senderId,
    text,
    senderName,
    senderRole, // 'student' or 'teacher'
    schoolCode, // So teachers can query all active chats in their school
    isRead: false,
    createdAt: serverTimestamp()
  });
}

export function listenAllSchoolChats(schoolCode, callback) {
  // Listen to all messages in the school to build a chat list
  const q = query(
    collection(db, 'messages'),
    where('schoolCode', '==', schoolCode),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
}

export async function markChatAsRead(chatRoomId, readerRole) {
  // If reader is teacher, mark all where senderRole == student as read
  // We'll do a simple batch update (or just ignore read status for now to save complexity)
}


// ─── LIVE SESSIONS (CANLI SINIF) ────────────────────────────────

export function listenToLiveSession(schoolCode, gradeNumber, callback) {
  if (!schoolCode || !gradeNumber) return () => {};
  const docId = schoolCode + '_' + gradeNumber;
  return onSnapshot(doc(db, 'live_sessions', docId), (snap) => {
    if (snap.exists()) callback({ id: snap.id, ...snap.data() });
    else callback(null);
  });
}

export async function setLiveSession(schoolCode, gradeNumber, data) {
  const docId = schoolCode + '_' + gradeNumber;
  await setDoc(doc(db, 'live_sessions', docId), {
    ...data,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function saveLiveQuestion(schoolCode, gradeNumber, questionData) {
  if (!schoolCode || !gradeNumber || !questionData?.questionId) return;
  const qId = String(questionData.questionId);
  await setDoc(doc(db, 'live_questions', qId), {
    ...questionData,
    schoolCode,
    gradeNumber: String(gradeNumber),
    createdAt: serverTimestamp()
  }, { merge: true });
}

export async function submitLiveAnswer(arg1, questionId, studentId, studentName, answer, studentSection = '', extraDetails = {}) {
  let payload = {};
  if (typeof arg1 === 'object' && arg1 !== null) {
    payload = {
      ...arg1,
      createdAt: serverTimestamp()
    };
  } else {
    payload = {
      sessionId: arg1,
      questionId,
      studentId,
      studentName,
      studentSection,
      answer,
      ...extraDetails,
      createdAt: serverTimestamp()
    };
  }
  await addDoc(collection(db, 'live_answers'), payload);
}

export async function getStudentLiveAnswers(studentId) {
  if (!studentId) return [];
  try {
    const q = query(
      collection(db, 'live_answers'),
      where('studentId', '==', studentId)
    );
    const snap = await getDocs(q);
    const answers = snap.docs.map(d => ({ id: d.id, ...d.data() }));

    // Eksik soru başlığı veya slaytı varsa live_questions koleksiyonundan tamamla
    const populated = await Promise.all(answers.map(async (ans) => {
      if ((!ans.questionText || !ans.questionSlide) && ans.questionId) {
        try {
          const qDoc = await getDoc(doc(db, 'live_questions', String(ans.questionId)));
          if (qDoc.exists()) {
            const qData = qDoc.data();
            return {
              ...ans,
              questionText: ans.questionText || qData.questionText || qData.currentQuestion || '',
              questionSlide: ans.questionSlide || qData.imageUrl || qData.currentSlide || '',
              questionType: ans.questionType || qData.type || 'text',
              pollOptions: ans.pollOptions || qData.options || []
            };
          }
        } catch (e) {
          // ignore error
        }
      }
      return ans;
    }));

    return populated.sort((a, b) => {
      const timeA = a.createdAt?.toMillis?.() || (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
      const timeB = b.createdAt?.toMillis?.() || (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
      return timeB - timeA;
    });
  } catch (err) {
    console.error('Error fetching live answers for student:', err);
    return [];
  }
}

export async function getLiveQuestionsHistory(schoolCode, gradeNumber) {
  if (!schoolCode || !gradeNumber) return [];
  try {
    const q = query(
      collection(db, 'live_questions'),
      where('schoolCode', '==', schoolCode),
      where('gradeNumber', '==', String(gradeNumber))
    );
    const snap = await getDocs(q);
    const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return list.sort((a, b) => {
      const timeA = a.createdAt?.toMillis?.() || (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
      const timeB = b.createdAt?.toMillis?.() || (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
      return timeB - timeA;
    });
  } catch (err) {
    console.error('Error fetching live questions history:', err);
    return [];
  }
}

export function listenToLiveAnswers(sessionId, questionId, callback) {
  if (!sessionId || !questionId) return () => {};
  const q = query(
    collection(db, 'live_answers'),
    where('sessionId', '==', sessionId),
    where('questionId', '==', questionId)
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}


// ─── OHEP DOJO (SINIF YILDIZLARI) ────────────────────────────────

export async function awardDojoPoints(studentId, points, reason) {
  const userRef = doc(db, 'users', studentId);
  await updateDoc(userRef, {
    dojoPoints: increment(points),
    lastDojoAward: {
      id: Date.now().toString(),
      points: points,
      reason: reason,
      timestamp: serverTimestamp()
    }
  });
}


// --- ROBOT ANNOUNCEMENTS ---
export const sendRobotAnnouncement = async (message) => {
  const docRef = doc(db, 'classes', 'GLOBAL_ROBOT_ANNOUNCEMENT')
  await setDoc(docRef, { message, timestamp: Date.now() })
}

export const listenToRobotAnnouncement = (callback) => {
  return onSnapshot(doc(db, 'classes', 'GLOBAL_ROBOT_ANNOUNCEMENT'), (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data())
    }
  })
}

// --- DIGITAL BOARD ---
export async function getDigitalBoardSettings(schoolCode) {
  if (!schoolCode) schoolCode = 'OHEP'
  const docRef = doc(db, 'school_settings', `digital_board_${schoolCode}`)
  const snap = await getDoc(docRef)
  if (snap.exists()) {
    return snap.data()
  }
  return {
    backgroundImageUrl: '',
    dutyTeachers: { primary: '', middle: '', high: '' },
    examDates: { lgs: '', tyt: '', ayt: '' },
    timetable: [],
    dailyMenu: [],
    quoteOfTheDay: ''
  }
}

export async function updateDigitalBoardSettings(schoolCode, data) {
  if (!schoolCode) schoolCode = 'OHEP'
  const docRef = doc(db, 'school_settings', `digital_board_${schoolCode}`)
  await setDoc(docRef, data, { merge: true })
}

// --- AI LOGS & LIMITS ---
export const checkAndIncrementAILimit = async (studentId) => {
  const userRef = doc(db, 'users', studentId);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return false;
  
  const data = snap.data();
  const today = new Date().toISOString().split('T')[0];
  
  const aiUsage = data.aiUsage || {};
  const todayUsage = (aiUsage.date === today) ? (aiUsage.count || 0) : 0;
  
  if (todayUsage >= 20) {
    return false; // Limit reached
  }
  
  // Increment
  await updateDoc(userRef, {
    aiUsage: {
      date: today,
      count: todayUsage + 1
    }
  });
  
  return true; // OK to proceed
}

export const logAIPrompt = async (schoolCode, userProfile, promptText, modelResponse) => {
  try {
    await addDoc(collection(db, 'ai_logs'), {
      schoolCode,
      userId: userProfile?.uid || 'system',
      userName: userProfile?.fullName || 'Sistem',
      prompt: promptText,
      response: modelResponse,
      timestamp: new Date().toISOString()
    })
  } catch (err) {
    console.error("AI log kaydedilemedi:", err)
  }
}

export async function getCurriculumEdits() {
  const q = query(collection(db, 'curriculum_edits'))
  const snap = await getDocs(q)
  const edits = {}
  snap.docs.forEach(d => {
    const data = d.data()
    // Group by grade and week
    const key = `${data.grade}_${data.week}`
    // If there are multiple edits for the same week, we should take the latest. 
    // Assuming the query doesn't sort, we can sort in JS or use the last one.
    // To be safe, we'll compare editedAt if they exist.
    if (!edits[key] || (data.editedAt && edits[key].editedAt && data.editedAt.toMillis() > edits[key].editedAt.toMillis())) {
      edits[key] = data
    }
  })
  return edits
}

export async function getAssignmentsBySchool(schoolCode) {
  const constraints = []
  if (schoolCode) constraints.push(where('schoolCode', '==', schoolCode))
  const q = query(collection(db, 'assignments'), ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
}

export async function getAllClassStudents() {
  const snap = await getDocs(collection(db, 'class_students'));
  return snap.docs.map(d => d.data());
}

// ─── TEKNOFEST & TÜBİTAK PROJE ASİSTANI TASLAKLARI ───────────────────────────

export async function saveProjectAssistantDraft(draftData) {
  const { id, ...rest } = draftData;
  if (id) {
    const docRef = doc(db, 'project_drafts', id);
    await updateDoc(docRef, {
      ...rest,
      updatedAt: serverTimestamp()
    });
    return id;
  } else {
    const docRef = await addDoc(collection(db, 'project_drafts'), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  }
}

export async function getProjectDraftsByStudent(studentId) {
  if (!studentId) return [];
  const q = query(
    collection(db, 'project_drafts'),
    where('userId', '==', studentId)
  );
  const snap = await getDocs(q);
  const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  return items.sort((a, b) => {
    const tA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : (a.createdAt?.toMillis ? a.createdAt.toMillis() : 0);
    const tB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : (b.createdAt?.toMillis ? b.createdAt.toMillis() : 0);
    return tB - tA;
  });
}

export async function getAllProjectDraftsForSchool(schoolCode) {
  let q;
  if (schoolCode) {
    q = query(collection(db, 'project_drafts'), where('schoolCode', '==', schoolCode));
  } else {
    q = query(collection(db, 'project_drafts'));
  }
  const snap = await getDocs(q);
  const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  return items.sort((a, b) => {
    const tA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : 0;
    const tB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : 0;
    return tB - tA;
  });
}

export async function deleteProjectAssistantDraft(draftId) {
  if (!draftId) return;
  await deleteDoc(doc(db, 'project_drafts', draftId));
}


// ─── BRANŞ VE KAZANIM PROJELERİ (BRANCH PROJECTS) ───────────────

export async function assignBranchProject(projectData) {
  const docRef = await addDoc(collection(db, 'branch_project_assignments'), {
    ...projectData,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

export async function getBranchProjectsForTeacher(teacherId, schoolCode) {
  // teacherId: string | string[] | null (null => yönetici: tüm atamalar)
  try {
    const col = collection(db, 'branch_project_assignments');
    const byId = new Map();
    const add = (snap) => snap.docs.forEach(d => byId.set(d.id, { id: d.id, ...d.data() }));
    const ids = (Array.isArray(teacherId) ? teacherId : [teacherId]).filter(Boolean);
    if (ids.length === 0) {
      // Yönetici: okuldaki tüm atamalar (okul kodu eşleşmese bile hepsi görünsün)
      add(await getDocs(col));
    } else {
      for (const id of ids) {
        add(await getDocs(query(col, where('assignedBy', '==', id))));
      }
    }
    return Array.from(byId.values()).sort((a, b) => {
      const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return tB - tA;
    });
  } catch (err) {
    console.error('Error in getBranchProjectsForTeacher:', err);
    return [];
  }
}

export async function getBranchProjectsForStudent(studentId, schoolCode, gradeNumber, section) {
  if (!schoolCode) return [];
  try {
    let q;
    if (gradeNumber) {
      q = query(
        collection(db, 'branch_project_assignments'),
        where('schoolCode', '==', schoolCode),
        where('grade', '==', String(gradeNumber))
      );
    } else {
      q = query(
        collection(db, 'branch_project_assignments'),
        where('schoolCode', '==', schoolCode)
      );
    }
    const snap = await getDocs(q);
    const allForGrade = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    
    // Filter for student
    const filtered = allForGrade.filter(item => {
      // If targeted students specified
      if (item.targetStudentIds && Array.isArray(item.targetStudentIds) && item.targetStudentIds.length > 0) {
        if (!item.targetStudentIds.includes('ALL') && !item.targetStudentIds.includes(studentId)) {
          return false;
        }
      }
      // If targeted section specified
      if (item.targetSection && item.targetSection !== 'ALL' && section) {
        if (item.targetSection !== section) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return tB - tA;
    });
  } catch (err) {
    console.error('Error in getBranchProjectsForStudent:', err);
    return [];
  }
}

export async function submitBranchProject(submissionData) {
  const { assignmentId, studentId } = submissionData;
  if (!assignmentId || !studentId) return null;

  // Check if existing submission
  const q = query(
    collection(db, 'branch_project_submissions'),
    where('assignmentId', '==', assignmentId),
    where('studentId', '==', studentId)
  );
  const snap = await getDocs(q);

  if (!snap.empty) {
    const existingDoc = snap.docs[0];
    await updateDoc(doc(db, 'branch_project_submissions', existingDoc.id), {
      ...submissionData,
      updatedAt: serverTimestamp()
    });
    return existingDoc.id;
  } else {
    const docRef = await addDoc(collection(db, 'branch_project_submissions'), {
      ...submissionData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  }
}

export async function getStudentBranchSubmissions(studentId) {
  if (!studentId) return [];
  try {
    const q = query(
      collection(db, 'branch_project_submissions'),
      where('studentId', '==', studentId)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('Error in getStudentBranchSubmissions:', err);
    return [];
  }
}

export async function getBranchSubmissionsForAssignment(assignmentId) {
  if (!assignmentId) return [];
  try {
    const q = query(
      collection(db, 'branch_project_submissions'),
      where('assignmentId', '==', assignmentId)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('Error in getBranchSubmissionsForAssignment:', err);
    return [];
  }
}

export async function getBranchSubmissionsForSchool(schoolCode, branch = null) {
  if (!schoolCode) return [];
  try {
    let q = query(
      collection(db, 'branch_project_submissions'),
      where('schoolCode', '==', schoolCode)
    );
    const snap = await getDocs(q);
    let list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (branch && branch !== 'all') {
      list = list.filter(item => item.branch === branch);
    }
    return list.sort((a, b) => {
      const tA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : (a.createdAt?.toMillis ? a.createdAt.toMillis() : 0);
      const tB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : (b.createdAt?.toMillis ? b.createdAt.toMillis() : 0);
      return tB - tA;
    });
  } catch (err) {
    console.error('Error in getBranchSubmissionsForSchool:', err);
    return [];
  }
}

export async function gradeBranchSubmission(submissionId, score, feedback, isShowcase = false) {
  if (!submissionId) return;
  await updateDoc(doc(db, 'branch_project_submissions', submissionId), {
    score: score !== '' ? Number(score) : null,
    feedback: feedback || '',
    isShowcase: !!isShowcase,
    gradedAt: serverTimestamp()
  });
}

export async function deleteBranchProjectAssignment(assignmentId) {
  if (!assignmentId) return;
  await deleteDoc(doc(db, 'branch_project_assignments', assignmentId));
}

