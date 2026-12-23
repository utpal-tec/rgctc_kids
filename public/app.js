// public/app.js
const ADMIN_TOKEN_KEY = 'rgctc_admin_token';

let pendingExamCandidate = null;
let pendingPopupRegNo = '';
let lastSyncTime = 0;

let currentExam = {
    attemptId: '',
    regNo: '',
    studentName: '',
    meta: '',
    section: '',
    courseOrModule: '',
    questions: [],
    answers: {},
    currentIndex: 0,
    timerInterval: null,
    remainingSeconds: 0,
    isSubmitting: false
};

function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function toUpperInput(value) {
    return String(value || '').trim().toUpperCase();
}

function attachUppercaseListeners() {
    const ids = [
        'reg-name',
        'reg-father',
        'kids-reg-name',
        'kids-reg-roll',
        'cbt-reg-no',
        'kids-login-name',
        'kids-login-roll'
    ];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.textTransform = 'uppercase';
        el.addEventListener('input', () => {
            const pos = el.selectionStart;
            el.value = el.value.toUpperCase();
            if (typeof pos === 'number') {
                el.setSelectionRange(pos, pos);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', attachUppercaseListeners);

function getAdminToken() {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
}

function setAdminToken(token) {
    if (token) {
        localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
}

function getAdminHeaders(includeJson = false) {
    const headers = {};
    const token = getAdminToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    if (includeJson) {
        headers['Content-Type'] = 'application/json';
    }
    return headers;
}

function handleAdminUnauthorized(res) {
    if (res.status === 401) {
        setAdminToken('');
        showSection('admin-login');
        const err = document.getElementById('admin-login-err');
        if (err) {
            err.textContent = 'Session expired. Please log in again.';
            err.style.display = 'block';
        }
        return true;
    }
    return false;
}

function showSection(id) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (id === 'registration') loadKidsModuleDropdowns();
    attachUppercaseListeners();
}

function switchRegTab(type) {
    document.getElementById('tab-course-reg').classList.toggle('active', type === 'course');
    document.getElementById('tab-kids-reg').classList.toggle('active', type === 'kids');
    document.getElementById('course-reg-form').style.display = type === 'course' ? 'block' : 'none';
    document.getElementById('kids-reg-form').style.display = type === 'kids' ? 'block' : 'none';
}

function switchAdminMainTab(tab) {
    document.getElementById('admin-main-course').classList.toggle('active', tab === 'course');
    document.getElementById('admin-main-kids').classList.toggle('active', tab === 'kids');
    document.getElementById('admin-main-mods').classList.toggle('active', tab === 'mods');

    document.getElementById('admin-course-section').style.display = tab === 'course' ? 'block' : 'none';
    document.getElementById('admin-kids-section').style.display = tab === 'kids' ? 'block' : 'none';
    document.getElementById('admin-kids-tab').style.display = tab === 'mods' ? 'block' : 'none';
}

function switchCourseSubTab(sub) {
    document.getElementById('course-sub-reg').classList.toggle('active', sub === 'reg');
    document.getElementById('course-sub-exams').classList.toggle('active', sub === 'exams');
    document.getElementById('course-reg-panel').style.display = sub === 'reg' ? 'block' : 'none';
    document.getElementById('course-exams-panel').style.display = sub === 'exams' ? 'block' : 'none';
}

function switchKidsSubTab(sub) {
    document.getElementById('kids-sub-reg').classList.toggle('active', sub === 'reg');
    document.getElementById('kids-sub-exams').classList.toggle('active', sub === 'exams');
    document.getElementById('kids-reg-panel').style.display = sub === 'reg' ? 'block' : 'none';
    document.getElementById('kids-exams-panel').style.display = sub === 'exams' ? 'block' : 'none';
}

async function getAllKidsModules() {
    const modules = { ...(QUESTION_BANK?.kids || {}) };
    try {
        const res = await fetch('/api/kids-modules');
        if (res.ok) {
            const dbMods = await res.json();
            dbMods.forEach(m => {
                modules[m.moduleName] = {
                    durationMinutes: m.durationMinutes,
                    questions: m.questions
                };
            });
        }
    } catch (e) { }
    return modules;
}

async function loadKidsModuleDropdowns() {
    const mods = await getAllKidsModules();
    const names = Object.keys(mods);
    const regSelect = document.getElementById('kids-reg-module');
    const adminSelect = document.getElementById('admin-q-module');
    if (regSelect) regSelect.innerHTML = names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    if (adminSelect) adminSelect.innerHTML = names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
}

async function submitCourseReg(e) {
    e.preventDefault();
    const payload = {
        name: toUpperInput(document.getElementById('reg-name').value),
        fatherName: toUpperInput(document.getElementById('reg-father').value),
        course: toUpperInput(document.getElementById('reg-course').value),
        dob: document.getElementById('reg-dob').value,
        section: 'Course'
    };

    const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (res.ok && data.success) {
        e.target.reset();
        pendingPopupRegNo = toUpperInput(data.regNo);
        document.getElementById('popup-reg-no').textContent = pendingPopupRegNo;
        document.getElementById('reg-popup-modal').style.display = 'flex';
    } else {
        showAlert('reg-msg', data.message || 'Registration failed!', true);
    }
}

function closeRegPopupAndGoCbt() {
    document.getElementById('reg-popup-modal').style.display = 'none';
    if (pendingPopupRegNo) {
        document.getElementById('cbt-reg-no').value = pendingPopupRegNo;
        pendingPopupRegNo = '';
    }
    showSection('cbt-login');
}

async function submitKidsReg(e) {
    e.preventDefault();
    const payload = {
        name: toUpperInput(document.getElementById('kids-reg-name').value),
        rollNo: toUpperInput(document.getElementById('kids-reg-roll').value),
        moduleName: document.getElementById('kids-reg-module').value,
        section: 'Kids'
    };
    const res = await fetch('/api/register-kids', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (res.ok && data.success) {
        showAlert('reg-msg', 'Kids registration completed successfully!');
        e.target.reset();
    } else {
        showAlert('reg-msg', data.message || 'Kids registration failed!', true);
    }
}

function showAlert(id, text, isError = false) {
    const el = document.getElementById(id);
    el.textContent = text;
    el.classList.toggle('error', isError);
    el.style.display = 'block';
    setTimeout(() => {
        el.style.display = 'none';
        el.classList.remove('error');
    }, 6000);
}

function verifyKidsPassword(e) {
    e.preventDefault();
    const pass = document.getElementById('kids-pass-input').value;
    if (pass === 'kids123') {
        document.getElementById('kids-pass-err').style.display = 'none';
        showSection('kids-login');
    } else {
        document.getElementById('kids-pass-err').style.display = 'block';
    }
}

async function verifyCourseLogin(e) {
    e.preventDefault();
    const regNo = toUpperInput(document.getElementById('cbt-reg-no').value);
    const dob = document.getElementById('cbt-dob').value.trim();
    const err = document.getElementById('cbt-login-err');

    const res = await fetch('/api/course-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ regNo, dob })
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
        err.textContent = data.message || 'Invalid Registration Number or Date of Birth!';
        err.style.display = 'block';
        return;
    }

    err.style.display = 'none';
    pendingExamCandidate = { section: 'Course', data: data.student };
    renderVerificationScreen();
}

async function verifyKidsLogin(e) {
    e.preventDefault();
    const name = toUpperInput(document.getElementById('kids-login-name').value);
    const rollNo = toUpperInput(document.getElementById('kids-login-roll').value);
    const err = document.getElementById('kids-login-err');

    const res = await fetch(`/api/kids-login?name=${encodeURIComponent(name)}&rollNo=${encodeURIComponent(rollNo)}`);
    const data = await res.json();

    if (!res.ok || !data.success) {
        err.textContent = data.message || 'Name or Roll Number not found!';
        err.style.display = 'block';
        return;
    }

    err.style.display = 'none';
    pendingExamCandidate = { section: 'Kids', data: data.student };
    renderVerificationScreen();
}

function renderVerificationScreen() {
    const box = document.getElementById('verify-details-box');
    const heading = document.getElementById('verify-heading');
    document.getElementById('verify-check').checked = false;
    document.getElementById('verify-err').style.display = 'none';

    if (pendingExamCandidate.section === 'Course') {
        const s = pendingExamCandidate.data;
        heading.textContent = 'Course Candidate Verification';
        box.innerHTML = `
      <p><strong>Student Name:</strong> ${escapeHtml(toUpperInput(s.name))}</p>
      <p><strong>Father's Name:</strong> ${escapeHtml(toUpperInput(s.fatherName) || '-')}</p>
      <p><strong>Registration Number:</strong> ${escapeHtml(toUpperInput(s.regNo))}</p>
      <p><strong>Date of Birth:</strong> ${escapeHtml(s.dob)}</p>
      <p><strong>Course:</strong> ${escapeHtml(toUpperInput(s.course))}</p>
    `;
    } else {
        const s = pendingExamCandidate.data;
        heading.textContent = 'Kids Candidate Verification';
        box.innerHTML = `
      <p><strong>Student Name:</strong> ${escapeHtml(toUpperInput(s.name))}</p>
      <p><strong>Roll Number:</strong> ${escapeHtml(toUpperInput(s.rollNo))}</p>
      <p><strong>Assigned Module:</strong> ${escapeHtml(s.moduleName)}</p>
    `;
    }
    showSection('cbt-verify');
}

function cancelVerificationBack() {
    if (pendingExamCandidate?.section === 'Kids') {
        showSection('kids-login');
    } else {
        showSection('cbt-login');
    }
}

function goToExamRules() {
    if (!document.getElementById('verify-check').checked) {
        document.getElementById('verify-err').style.display = 'block';
        return;
    }
    document.getElementById('verify-err').style.display = 'none';
    document.getElementById('rules-check').checked = false;
    document.getElementById('rules-err').style.display = 'none';
    showSection('cbt-rules');
}

async function launchExamFromRules() {
    if (!document.getElementById('rules-check').checked) {
        document.getElementById('rules-err').style.display = 'block';
        return;
    }
    document.getElementById('rules-err').style.display = 'none';

    if (!pendingExamCandidate) {
        showSection('home');
        return;
    }

    if (pendingExamCandidate.section === 'Course') {
        const s = pendingExamCandidate.data;
        const courseObj = QUESTION_BANK?.courses?.[s.course];
        const allQ = [];
        if (courseObj?.contents) {
            Object.entries(courseObj.contents).forEach(([topic, qList]) => {
                qList.forEach(item => allQ.push({ ...item, topic }));
            });
        }
        await beginExamSession({
            regNo: toUpperInput(s.regNo),
            name: toUpperInput(s.name),
            meta: toUpperInput(s.regNo),
            section: 'Course',
            courseOrModule: s.course,
            questions: allQ,
            minutes: courseObj?.durationMinutes || 60
        });
    } else {
        const s = pendingExamCandidate.data;
        const allMods = await getAllKidsModules();
        const modObj = allMods[s.moduleName] || { durationMinutes: 60, questions: [] };
        const qList = (modObj.questions || []).map(q => ({ ...q, topic: s.moduleName }));
        await beginExamSession({
            regNo: '',
            name: toUpperInput(s.name),
            meta: toUpperInput(s.rollNo),
            section: 'Kids',
            courseOrModule: s.moduleName,
            questions: qList,
            minutes: modObj.durationMinutes || 60
        });
    }
}

function applyQuestionOrder(questions, questionOrder) {
    const indexed = questions.map((q, origIdx) => ({ ...q, origIdx }));
    if (!Array.isArray(questionOrder) || questionOrder.length !== questions.length) {
        return indexed;
    }
    const used = new Set();
    const ordered = [];
    for (const idx of questionOrder) {
        if (Number.isInteger(idx) && idx >= 0 && idx < indexed.length && !used.has(idx)) {
            used.add(idx);
            ordered.push(indexed[idx]);
        }
    }
    indexed.forEach(item => {
        if (!used.has(item.origIdx)) ordered.push(item);
    });
    return ordered;
}

async function beginExamSession({ regNo, name, meta, section, courseOrModule, questions, minutes }) {
    const durationSeconds = (minutes || 60) * 60;
    let attemptId = '';
    let remainingSeconds = durationSeconds;
    let questionOrder = [];
    let savedAnswers = {};

    try {
        const res = await fetch('/api/start-exam', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                regNo,
                name,
                meta,
                section,
                courseOrModule,
                total: questions.length,
                durationSeconds
            })
        });
        const data = await res.json();
        if (res.status === 403) {
            alert(data.message || 'Exam already submitted for this session.');
            showSection('home');
            return;
        }
        if (res.ok && data.success) {
            attemptId = data.attemptId;
            if (typeof data.remainingSeconds === 'number') {
                remainingSeconds = data.remainingSeconds;
            }
            if (Array.isArray(data.questionOrder)) {
                questionOrder = data.questionOrder;
            }
            if (data.answers && typeof data.answers === 'object') {
                Object.entries(data.answers).forEach(([k, v]) => {
                    savedAnswers[Number(k)] = Number(v);
                });
            }
        }
    } catch (e) { }

    const orderedQuestions = applyQuestionOrder(questions, questionOrder);

    currentExam = {
        attemptId,
        regNo: toUpperInput(regNo),
        studentName: toUpperInput(name),
        meta: toUpperInput(meta),
        section,
        courseOrModule,
        questions: orderedQuestions,
        answers: savedAnswers,
        currentIndex: 0,
        timerInterval: null,
        remainingSeconds,
        isSubmitting: false
    };

    document.getElementById('exam-title').textContent = `${courseOrModule} CBT Examination`;
    document.getElementById('exam-student-info').textContent = `${currentExam.studentName} (${currentExam.meta})`;
    showSection('exam-screen');
    updateTimerDisplay();
    renderQuestion();
    renderPalette();
    startTimer();
}

function updateTimerDisplay() {
    const el = document.getElementById('exam-timer');
    if (!el) return;
    const sec = Math.max(0, currentExam.remainingSeconds);
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
}

async function syncExamProgress(force = false) {
    if (!currentExam.attemptId || currentExam.isSubmitting) return;
    const now = Date.now();
    if (!force && now - lastSyncTime < 2500) return;
    lastSyncTime = now;

    try {
        await fetch('/api/sync-exam', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                attemptId: currentExam.attemptId,
                answers: currentExam.answers,
                remainingSeconds: currentExam.remainingSeconds,
                total: currentExam.questions.length
            })
        });
    } catch (e) { }
}

function startTimer() {
    clearInterval(currentExam.timerInterval);
    currentExam.timerInterval = setInterval(() => {
        if (currentExam.remainingSeconds <= 0) {
            clearInterval(currentExam.timerInterval);
            confirmFinalSubmit();
            return;
        }
        currentExam.remainingSeconds--;
        updateTimerDisplay();

        if (currentExam.remainingSeconds % 10 === 0) {
            syncExamProgress(true);
        }
    }, 1000);
}

window.addEventListener('beforeunload', () => {
    if (!currentExam.attemptId || currentExam.isSubmitting) return;
    const payload = JSON.stringify({
        attemptId: currentExam.attemptId,
        answers: currentExam.answers,
        remainingSeconds: currentExam.remainingSeconds,
        total: currentExam.questions.length
    });
    if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/sync-exam', new Blob([payload], { type: 'application/json' }));
    }
});

function renderQuestion() {
    const q = currentExam.questions[currentExam.currentIndex];
    if (!q) {
        document.getElementById('q-number').textContent = 'No Questions';
        document.getElementById('q-topic').textContent = currentExam.courseOrModule;
        document.getElementById('q-text').textContent = 'No questions found for this module/course yet.';
        document.getElementById('q-options').innerHTML = '';
        return;
    }
    const key = q.origIdx;
    document.getElementById('q-number').textContent = `Question ${currentExam.currentIndex + 1} of ${currentExam.questions.length}`;
    document.getElementById('q-topic').textContent = q.topic || '';
    document.getElementById('q-text').textContent = q.q;

    const optsDiv = document.getElementById('q-options');
    optsDiv.innerHTML = q.options
        .map(
            (opt, idx) => `
    <label class="option-item">
      <input type="radio" name="ans" value="${idx}" ${currentExam.answers[key] === idx ? 'checked' : ''} onchange="saveAnswer(${idx})" />
      <span>${escapeHtml(opt)}</span>
    </label>
  `
        )
        .join('');
    renderPalette();
}

function saveAnswer(idx) {
    const q = currentExam.questions[currentExam.currentIndex];
    if (!q) return;
    currentExam.answers[q.origIdx] = idx;
    renderPalette();
    syncExamProgress(true);
}

function clearResponse() {
    const q = currentExam.questions[currentExam.currentIndex];
    if (!q) return;
    delete currentExam.answers[q.origIdx];
    renderQuestion();
    syncExamProgress(true);
}

function prevQuestion() {
    if (currentExam.currentIndex > 0) {
        currentExam.currentIndex--;
        renderQuestion();
    }
}

function nextQuestion() {
    if (currentExam.currentIndex < currentExam.questions.length - 1) {
        currentExam.currentIndex++;
        renderQuestion();
    }
}

function renderPalette() {
    const grid = document.getElementById('palette-grid');
    grid.innerHTML = currentExam.questions
        .map((q, i) => {
            let cls = 'p-btn';
            if (currentExam.answers[q.origIdx] !== undefined) cls += ' answered';
            if (i === currentExam.currentIndex) cls += ' current';
            return `<button class="${cls}" onclick="currentExam.currentIndex=${i};renderQuestion()">${i + 1}</button>`;
        })
        .join('');
}

function submitExam() {
    const total = currentExam.questions.length;
    const attempted = Object.keys(currentExam.answers).length;
    const notAttempted = Math.max(0, total - attempted);

    document.getElementById('sum-total').textContent = total;
    document.getElementById('sum-answered').textContent = attempted;
    document.getElementById('sum-unanswered').textContent = notAttempted;
    document.getElementById('submit-confirm-modal').style.display = 'flex';
}

function closeSubmitModal() {
    document.getElementById('submit-confirm-modal').style.display = 'none';
}

async function confirmFinalSubmit() {
    if (currentExam.isSubmitting) return;
    currentExam.isSubmitting = true;
    closeSubmitModal();
    clearInterval(currentExam.timerInterval);

    const total = currentExam.questions.length;
    let attemptedCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    currentExam.questions.forEach(q => {
        const selected = currentExam.answers[q.origIdx];
        if (selected !== undefined && selected !== null) {
            attemptedCount++;
            if (Number(selected) === Number(q.ans)) {
                correctCount++;
            } else {
                wrongCount++;
            }
        }
    });

    const unansweredCount = Math.max(0, total - attemptedCount);

    await fetch('/api/submit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            attemptId: currentExam.attemptId,
            regNo: currentExam.regNo,
            name: currentExam.studentName,
            meta: currentExam.meta,
            section: currentExam.section,
            courseOrModule: currentExam.courseOrModule,
            score: correctCount,
            total,
            attemptedCount,
            unansweredCount,
            correctCount,
            wrongCount,
            answers: currentExam.answers
        })
    });

    pendingExamCandidate = null;
    showSection('exam-success');
}

async function adminLogin(e) {
    e.preventDefault();
    const err = document.getElementById('admin-login-err');
    const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: document.getElementById('admin-user').value.trim(),
            password: document.getElementById('admin-pass').value
        })
    });
    const data = await res.json();

    if (res.ok && data.success && data.token) {
        setAdminToken(data.token);
        err.style.display = 'none';
        showSection('admin-dashboard');
        switchAdminMainTab('course');
        await loadAdminDashboardData();
        await loadKidsModuleDropdowns();
    } else {
        setAdminToken('');
        err.textContent = data.message || 'Invalid User ID or Password!';
        err.style.display = 'block';
    }
}

function adminLogout() {
    setAdminToken('');
    showSection('home');
}

function renderExamRow(e, idField) {
    const isDone = e.status === 'Completed';
    const attemptedDisplay = e.attemptedCount ?? 0;
    const notAttemptedDisplay = isDone
        ? (e.unansweredCount ?? Math.max(0, (e.total || 0) - (e.attemptedCount || 0)))
        : '-';
    const correctDisplay = isDone ? `<span style="color:#16a34a;font-weight:700;">${e.correctCount ?? e.score ?? 0}</span>` : '-';
    const wrongDisplay = isDone ? `<span style="color:#dc2626;font-weight:700;">${e.wrongCount ?? 0}</span>` : '-';
    const scoreDisplay = isDone ? `<strong>${e.score} / ${e.total}</strong>` : '-';

    return `
      <tr>
        <td><strong>${escapeHtml(toUpperInput(e[idField] || e.meta) || '-')}</strong></td>
        <td>${escapeHtml(toUpperInput(e.name))}</td>
        <td>${escapeHtml(e.courseOrModule)}</td>
        <td><span class="status-pill ${isDone ? 'done' : 'started'}">${escapeHtml(e.status)}</span></td>
        <td>${scoreDisplay}</td>
        <td>${attemptedDisplay}</td>
        <td>${notAttemptedDisplay}</td>
        <td>${correctDisplay}</td>
        <td>${wrongDisplay}</td>
        <td>${escapeHtml(new Date(e.submittedAt || e.startedAt).toLocaleString())}</td>
        <td><button class="btn-danger" onclick="deleteExamAttempt('${escapeHtml(e._id)}')">Delete</button></td>
      </tr>
    `;
}

async function loadAdminDashboardData() {
    const res = await fetch('/api/admin/dashboard-data', {
        headers: getAdminHeaders()
    });
    if (handleAdminUnauthorized(res)) return;

    const data = await res.json();
    if (!data.success) return;

    const emptyRow = cols => `<tr><td colspan="${cols}" class="empty-cell">No records found</td></tr>`;

    document.getElementById('admin-course-reg-body').innerHTML = (data.courseRegistrations || []).length
        ? data.courseRegistrations
            .map(
                r => `
      <tr>
        <td><strong>${escapeHtml(toUpperInput(r.regNo) || '-')}</strong></td>
        <td>${escapeHtml(toUpperInput(r.name))}</td>
        <td>${escapeHtml(toUpperInput(r.fatherName) || '-')}</td>
        <td>${escapeHtml(toUpperInput(r.course))}</td>
        <td>${escapeHtml(r.dob || '-')}</td>
        <td><button class="btn-danger" onclick="deleteRegistration('${escapeHtml(r._id)}')">Delete</button></td>
      </tr>
    `
            )
            .join('')
        : emptyRow(6);

    document.getElementById('admin-course-exams-body').innerHTML = (data.courseExams || []).length
        ? data.courseExams.map(e => renderExamRow(e, 'regNo')).join('')
        : emptyRow(11);

    document.getElementById('admin-kids-reg-body').innerHTML = (data.kidsRegistrations || []).length
        ? data.kidsRegistrations
            .map(
                r => `
      <tr>
        <td><strong>${escapeHtml(toUpperInput(r.rollNo) || '-')}</strong></td>
        <td>${escapeHtml(toUpperInput(r.name))}</td>
        <td>${escapeHtml(r.moduleName)}</td>
        <td>${escapeHtml(new Date(r.createdAt).toLocaleDateString())}</td>
        <td><button class="btn-danger" onclick="deleteRegistration('${escapeHtml(r._id)}')">Delete</button></td>
      </tr>
    `
            )
            .join('')
        : emptyRow(5);

    document.getElementById('admin-kids-exams-body').innerHTML = (data.kidsExams || []).length
        ? data.kidsExams.map(e => renderExamRow(e, 'meta')).join('')
        : emptyRow(11);
}

async function deleteRegistration(id) {
    const res = await fetch(`/api/admin/registrations/${id}`, {
        method: 'DELETE',
        headers: getAdminHeaders()
    });
    if (handleAdminUnauthorized(res)) return;
    await loadAdminDashboardData();
}

async function deleteExamAttempt(id) {
    const res = await fetch(`/api/admin/exams/${id}`, {
        method: 'DELETE',
        headers: getAdminHeaders()
    });
    if (handleAdminUnauthorized(res)) return;
    await loadAdminDashboardData();
}

async function addKidsModule(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/kids-modules', {
        method: 'POST',
        headers: getAdminHeaders(true),
        body: JSON.stringify({
            moduleName: document.getElementById('new-mod-name').value.trim(),
            durationMinutes: Number(document.getElementById('new-mod-time').value)
        })
    });
    if (handleAdminUnauthorized(res)) return;

    const data = await res.json();
    if (res.ok && data.success) {
        alert('New module added!');
        e.target.reset();
        await loadKidsModuleDropdowns();
    } else {
        alert(data.message || 'Could not add module.');
    }
}

async function addKidsQuestion(e) {
    e.preventDefault();
    const mod = document.getElementById('admin-q-module').value;
    const res = await fetch(`/api/admin/kids-modules/${encodeURIComponent(mod)}/questions`, {
        method: 'POST',
        headers: getAdminHeaders(true),
        body: JSON.stringify({
            q: document.getElementById('admin-q-text').value.trim(),
            options: [
                document.getElementById('admin-opt-0').value.trim(),
                document.getElementById('admin-opt-1').value.trim(),
                document.getElementById('admin-opt-2').value.trim(),
                document.getElementById('admin-opt-3').value.trim()
            ],
            ans: Number(document.getElementById('admin-q-ans').value)
        })
    });
    if (handleAdminUnauthorized(res)) return;

    const data = await res.json();
    if (res.ok && data.success) {
        alert('Question saved successfully!');
        e.target.reset();
    } else {
        alert(data.message || 'Could not save question.');
    }
}