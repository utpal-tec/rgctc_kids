// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const MONGO_URI =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/rgctc_exam';

mongoose
    .connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch((err) => console.error('MongoDB Connection Error:', err.message));

function toUpperText(val) {
    return String(val || '').trim().toUpperCase();
}

// 1. Registration Schema (Course + Kids)
const registrationSchema = new mongoose.Schema({
    regNo: { type: String, unique: true, sparse: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true, uppercase: true },
    fatherName: { type: String, default: '', uppercase: true },
    course: { type: String, default: '', uppercase: true },
    dob: { type: String, default: '' },
    rollNo: { type: String, default: '', trim: true, uppercase: true },
    moduleName: { type: String, default: '' },
    section: { type: String, enum: ['Course', 'Kids'], required: true },
    createdAt: { type: Date, default: Date.now }
});
const Registration = mongoose.model('Registration', registrationSchema);

// 2. Exam Attempt / Result Schema (Started + Resume + Timer + Attempted/Not Attempted + Correct/Wrong)
const examAttemptSchema = new mongoose.Schema({
    regNo: { type: String, default: '', uppercase: true },
    name: { type: String, required: true, uppercase: true },
    meta: { type: String, default: '', uppercase: true },
    section: { type: String, enum: ['Course', 'Kids'], required: true },
    courseOrModule: { type: String, required: true },
    status: { type: String, enum: ['Started', 'Completed'], default: 'Started' },
    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    attemptedCount: { type: Number, default: 0 },
    unansweredCount: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },
    wrongCount: { type: Number, default: 0 },
    durationSeconds: { type: Number, default: 3600 },
    remainingSeconds: { type: Number, default: 3600 },
    questionOrder: [{ type: Number }],
    answers: { type: Map, of: Number, default: {} },
    startedAt: { type: Date, default: Date.now },
    lastSyncedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date, default: null }
});
const ExamAttempt = mongoose.model('ExamAttempt', examAttemptSchema);

// 3. Dynamic Kids Module & Questions Schema
const kidsModuleSchema = new mongoose.Schema({
    moduleName: { type: String, required: true, unique: true, trim: true },
    durationMinutes: { type: Number, default: 60 },
    questions: [
        {
            q: { type: String, required: true },
            options: [{ type: String, required: true }],
            ans: { type: Number, required: true }
        }
    ]
});
const KidsModule = mongoose.model('KidsModule', kidsModuleSchema);

function requireAdmin(req, res, next) {
    const token = req.headers.authorization;
    if (token === 'Bearer rgctc-admin-session-2026') {
        return next();
    }
    return res.status(401).json({ success: false, message: 'Unauthorized admin access' });
}

function escapeRegex(text) {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

async function generateUniqueRegNo() {
    const year = new Date().getFullYear().toString().slice(-2);
    for (let i = 0; i < 10; i++) {
        const num = crypto.randomInt(100000, 999999);
        const regNo = `RGCTC-${year}-${num}`;
        const exists = await Registration.exists({ regNo });
        if (!exists) return regNo;
    }
    return `RGCTC-${year}-${Date.now().toString().slice(-6)}`;
}

// Deterministic shuffle: একই candidateSeed-এর জন্য সবসময় একই order, ভিন্ন আইডিতে ভিন্ন order
function buildShuffledIndices(totalCount, candidateSeed) {
    const indices = Array.from({ length: totalCount }, (_, i) => i);
    const hash = crypto.createHash('sha256').update(String(candidateSeed)).digest();
    let seed = hash.readUInt32BE(0);

    function nextRand() {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    }

    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
}

function buildCandidateSeed(normalizedSection, regNo, name, meta, courseOrModule) {
    if (normalizedSection === 'Course') {
        return `Course:${toUpperText(regNo)}:${String(courseOrModule || '').trim()}`;
    }
    return `Kids:${toUpperText(name)}:${toUpperText(meta)}:${String(courseOrModule || '').trim()}`;
}

function findActiveAttemptFilter(normalizedSection, regNo, name, meta, courseOrModule) {
    if (normalizedSection === 'Course' && regNo) {
        return {
            section: 'Course',
            regNo: new RegExp(`^${escapeRegex(toUpperText(regNo))}$`, 'i'),
            courseOrModule: courseOrModule || 'General'
        };
    }
    return {
        section: 'Kids',
        name: new RegExp(`^${escapeRegex(toUpperText(name))}$`, 'i'),
        meta: new RegExp(`^${escapeRegex(toUpperText(meta))}$`, 'i'),
        courseOrModule: courseOrModule || 'General'
    };
}

// ---------------- REGISTRATION & LOGIN ----------------

// Course Student Registration (UPPERCASE enforced)
app.post('/api/register', async (req, res) => {
    try {
        const name = toUpperText(req.body.name);
        const fatherName = toUpperText(req.body.fatherName);
        const course = toUpperText(req.body.course);
        const dob = (req.body.dob || '').trim();

        if (!name || !fatherName || !course || !dob) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        const existing = await Registration.findOne({
            section: 'Course',
            name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
            fatherName: new RegExp(`^${escapeRegex(fatherName)}$`, 'i'),
            dob,
            course: new RegExp(`^${escapeRegex(course)}$`, 'i')
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: `You are already registered for ${existing.course}! Your Registration No: ${existing.regNo}`
            });
        }

        const regNo = await generateUniqueRegNo();
        const record = await Registration.create({
            regNo,
            name,
            fatherName,
            course,
            dob,
            section: 'Course'
        });

        res.json({
            success: true,
            id: record._id,
            regNo: record.regNo,
            name: record.name,
            course: record.course
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Course CBT Exam Login
app.post('/api/course-login', async (req, res) => {
    try {
        const regNo = toUpperText(req.body.regNo);
        const dob = (req.body.dob || '').trim();

        if (!regNo || !dob) {
            return res.status(400).json({
                success: false,
                message: 'Registration Number and Date of Birth are required'
            });
        }

        const student = await Registration.findOne({
            section: 'Course',
            regNo: new RegExp(`^${escapeRegex(regNo)}$`, 'i'),
            dob
        });

        if (!student) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Registration Number or Date of Birth!'
            });
        }

        const alreadySubmitted = await ExamAttempt.findOne({
            section: 'Course',
            regNo: new RegExp(`^${escapeRegex(student.regNo)}$`, 'i'),
            courseOrModule: student.course,
            status: 'Completed'
        });

        if (alreadySubmitted) {
            return res.status(403).json({
                success: false,
                message: 'Exam already submitted! You cannot take this exam again with this Registration Number.'
            });
        }

        res.json({
            success: true,
            student: {
                regNo: toUpperText(student.regNo),
                name: toUpperText(student.name),
                fatherName: toUpperText(student.fatherName),
                course: student.course,
                dob: student.dob
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Kids Student Registration (UPPERCASE enforced)
app.post('/api/register-kids', async (req, res) => {
    try {
        const name = toUpperText(req.body.name);
        const rollNo = toUpperText(req.body.rollNo);
        const moduleName = (req.body.moduleName || '').trim();

        if (!name || !rollNo || !moduleName) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        const existing = await Registration.findOne({
            section: 'Kids',
            name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
            rollNo: new RegExp(`^${escapeRegex(rollNo)}$`, 'i'),
            moduleName
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: `Already registered for ${moduleName} with this Name and Roll Number!`
            });
        }

        const record = await Registration.create({
            name,
            rollNo,
            moduleName,
            section: 'Kids'
        });

        res.json({ success: true, id: record._id, student: record });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Kids Login (UPPERCASE enforced)
app.get('/api/kids-login', async (req, res) => {
    try {
        const name = toUpperText(req.query.name);
        const rollNo = toUpperText(req.query.rollNo);
        if (!name || !rollNo) {
            return res.status(400).json({ success: false, message: 'Name and Roll No are required' });
        }
        const student = await Registration.findOne({
            section: 'Kids',
            name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
            rollNo: new RegExp(`^${escapeRegex(rollNo)}$`, 'i')
        }).sort({ createdAt: -1 });

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const alreadySubmitted = await ExamAttempt.findOne({
            section: 'Kids',
            name: new RegExp(`^${escapeRegex(student.name)}$`, 'i'),
            meta: new RegExp(`^${escapeRegex(student.rollNo)}$`, 'i'),
            courseOrModule: student.moduleName,
            status: 'Completed'
        });

        if (alreadySubmitted) {
            return res.status(403).json({
                success: false,
                message: 'Exam already submitted! You cannot take this module exam again.'
            });
        }

        res.json({
            success: true,
            student: {
                ...student.toObject(),
                name: toUpperText(student.name),
                rollNo: toUpperText(student.rollNo)
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ---------------- EXAM START, SYNC & SUBMISSION ----------------

app.post('/api/start-exam', async (req, res) => {
    try {
        const regNo = toUpperText(req.body.regNo);
        const name = toUpperText(req.body.name);
        const meta = toUpperText(req.body.meta);
        const { section, courseOrModule, total, durationSeconds } = req.body;
        const normalizedSection = section === 'Kids' ? 'Kids' : 'Course';
        const totalQuestions = Number(total) || 0;
        const durationSec = Math.max(60, Number(durationSeconds) || 3600);
        const filter = findActiveAttemptFilter(normalizedSection, regNo, name, meta, courseOrModule);

        const existingCompleted = await ExamAttempt.findOne({ ...filter, status: 'Completed' });
        if (existingCompleted) {
            return res.status(403).json({
                success: false,
                message: 'Exam already submitted for this session.'
            });
        }

        let attempt = await ExamAttempt.findOne({ ...filter, status: 'Started' }).sort({ startedAt: -1 });

        if (attempt) {
            const elapsed = Math.floor((Date.now() - new Date(attempt.lastSyncedAt || attempt.startedAt).getTime()) / 1000);
            const updatedRemaining = Math.max(0, (attempt.remainingSeconds ?? durationSec) - Math.max(0, elapsed));
            attempt.remainingSeconds = updatedRemaining;
            attempt.lastSyncedAt = new Date();
            if (!attempt.questionOrder || attempt.questionOrder.length === 0) {
                const seed = buildCandidateSeed(normalizedSection, regNo, name, meta, courseOrModule);
                attempt.questionOrder = buildShuffledIndices(totalQuestions, seed);
            }
            await attempt.save();
        } else {
            const seed = buildCandidateSeed(normalizedSection, regNo, name, meta, courseOrModule);
            const questionOrder = buildShuffledIndices(totalQuestions, seed);
            attempt = await ExamAttempt.create({
                regNo,
                name,
                meta,
                section: normalizedSection,
                courseOrModule: courseOrModule || 'General',
                status: 'Started',
                score: 0,
                total: totalQuestions,
                attemptedCount: 0,
                unansweredCount: totalQuestions,
                correctCount: 0,
                wrongCount: 0,
                durationSeconds: durationSec,
                remainingSeconds: durationSec,
                questionOrder,
                answers: {},
                startedAt: new Date(),
                lastSyncedAt: new Date()
            });
        }

        res.json({
            success: true,
            resumed: Boolean(attempt.attemptedCount > 0),
            attemptId: attempt._id,
            remainingSeconds: attempt.remainingSeconds,
            questionOrder: attempt.questionOrder,
            answers: Object.fromEntries(attempt.answers || [])
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.post('/api/sync-exam', async (req, res) => {
    try {
        const { attemptId, answers, remainingSeconds, total } = req.body;
        if (!attemptId) {
            return res.status(400).json({ success: false, message: 'attemptId is required' });
        }

        const attempt = await ExamAttempt.findById(attemptId);
        if (!attempt) {
            return res.status(404).json({ success: false, message: 'Exam attempt not found' });
        }
        if (attempt.status === 'Completed') {
            return res.json({ success: true, status: 'Completed', remainingSeconds: 0 });
        }

        const merged = new Map(attempt.answers || []);
        if (answers && typeof answers === 'object') {
            for (const [qIdx, optIdx] of Object.entries(answers)) {
                if (optIdx !== null && optIdx !== undefined && optIdx !== '') {
                    merged.set(String(qIdx), Number(optIdx));
                }
            }
        }

        attempt.answers = merged;
        attempt.attemptedCount = merged.size;
        const totalQuestions = Number(total) || attempt.total || 0;
        if (totalQuestions > 0) {
            attempt.total = totalQuestions;
            attempt.unansweredCount = Math.max(0, totalQuestions - merged.size);
        }

        if (typeof remainingSeconds === 'number' && !Number.isNaN(remainingSeconds)) {
            attempt.remainingSeconds = Math.max(
                0,
                Math.min(attempt.remainingSeconds ?? remainingSeconds, Math.floor(remainingSeconds))
            );
        }
        attempt.lastSyncedAt = new Date();
        await attempt.save();

        res.json({
            success: true,
            remainingSeconds: attempt.remainingSeconds,
            attemptedCount: attempt.attemptedCount,
            unansweredCount: attempt.unansweredCount
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.post('/api/submit-exam', async (req, res) => {
    try {
        const regNo = toUpperText(req.body.regNo);
        const name = toUpperText(req.body.name);
        const meta = toUpperText(req.body.meta);
        const {
            attemptId,
            section,
            courseOrModule,
            score,
            total,
            attemptedCount,
            unansweredCount,
            correctCount,
            wrongCount,
            answers
        } = req.body;

        const normalizedSection = section === 'Kids' ? 'Kids' : 'Course';
        const totalQuestions = Number(total) || 0;

        let mergedAnswers = {};
        let attempt = attemptId ? await ExamAttempt.findById(attemptId) : null;
        if (attempt && attempt.answers) {
            mergedAnswers = Object.fromEntries(attempt.answers);
        }
        if (answers && typeof answers === 'object') {
            for (const [k, v] of Object.entries(answers)) {
                if (v !== null && v !== undefined && v !== '') {
                    mergedAnswers[String(k)] = Number(v);
                }
            }
        }

        const finalAttempted =
            typeof attemptedCount === 'number' && !Number.isNaN(attemptedCount)
                ? Math.max(0, Math.floor(attemptedCount))
                : Object.keys(mergedAnswers).length;
        const finalUnanswered =
            typeof unansweredCount === 'number' && !Number.isNaN(unansweredCount)
                ? Math.max(0, Math.floor(unansweredCount))
                : Math.max(0, totalQuestions - finalAttempted);
        const finalCorrect =
            typeof correctCount === 'number' && !Number.isNaN(correctCount)
                ? Math.max(0, Math.floor(correctCount))
                : Math.max(0, Number(score) || 0);
        const finalWrong =
            typeof wrongCount === 'number' && !Number.isNaN(wrongCount)
                ? Math.max(0, Math.floor(wrongCount))
                : Math.max(0, finalAttempted - finalCorrect);
        const finalScore = typeof score === 'number' && !Number.isNaN(score) ? Number(score) : finalCorrect;

        const payload = {
            status: 'Completed',
            score: finalScore,
            total: totalQuestions,
            attemptedCount: finalAttempted,
            unansweredCount: finalUnanswered,
            correctCount: finalCorrect,
            wrongCount: finalWrong,
            remainingSeconds: 0,
            answers: new Map(Object.entries(mergedAnswers)),
            submittedAt: new Date()
        };

        if (attempt) {
            const updated = await ExamAttempt.findByIdAndUpdate(attempt._id, payload, { new: true });
            return res.json({
                success: true,
                id: updated._id,
                attemptedCount: updated.attemptedCount,
                unansweredCount: updated.unansweredCount,
                correctCount: updated.correctCount,
                wrongCount: updated.wrongCount
            });
        }

        const entry = await ExamAttempt.create({
            regNo,
            name,
            meta,
            section: normalizedSection,
            courseOrModule: courseOrModule || 'General',
            ...payload
        });

        res.json({
            success: true,
            id: entry._id,
            attemptedCount: entry.attemptedCount,
            unansweredCount: entry.unansweredCount,
            correctCount: entry.correctCount,
            wrongCount: entry.wrongCount
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ---------------- KIDS MODULES (PUBLIC READ) ----------------

app.get('/api/kids-modules', async (req, res) => {
    try {
        const modules = await KidsModule.find().sort({ moduleName: 1 });
        res.json(modules);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ---------------- ADMIN ROUTES ----------------

app.post('/api/admin/login', (req, res) => {
    const { userId, password } = req.body;
    const adminUser = (process.env.ADMIN_USER || 'admin').trim();
    const adminPass = (process.env.ADMIN_PASS || 'rgctc@2026').trim();

    if (userId === adminUser && password === adminPass) {
        return res.json({ success: true, token: 'rgctc-admin-session-2026' });
    }
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

app.get('/api/admin/dashboard-data', requireAdmin, async (req, res) => {
    try {
        const [courseRegistrations, kidsRegistrations, courseExams, kidsExams] = await Promise.all([
            Registration.find({ section: 'Course' }).sort({ createdAt: -1 }),
            Registration.find({ section: 'Kids' }).sort({ createdAt: -1 }),
            ExamAttempt.find({ section: 'Course' }).sort({ startedAt: -1 }),
            ExamAttempt.find({ section: 'Kids' }).sort({ startedAt: -1 })
        ]);

        res.json({
            success: true,
            courseRegistrations,
            kidsRegistrations,
            courseExams,
            kidsExams
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.delete('/api/admin/exams/:id', requireAdmin, async (req, res) => {
    try {
        await ExamAttempt.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.delete('/api/admin/registrations/:id', requireAdmin, async (req, res) => {
    try {
        await Registration.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.post('/api/admin/kids-modules', requireAdmin, async (req, res) => {
    try {
        const moduleName = (req.body.moduleName || '').trim();
        const durationMinutes = Number(req.body.durationMinutes) || 60;
        if (!moduleName) {
            return res.status(400).json({ success: false, message: 'Module name is required' });
        }
        const mod = await KidsModule.create({ moduleName, durationMinutes, questions: [] });
        res.json({ success: true, mod });
    } catch (err) {
        res.status(400).json({ success: false, message: 'Module already exists or invalid data' });
    }
});

app.post('/api/admin/kids-modules/:moduleName/questions', requireAdmin, async (req, res) => {
    try {
        const moduleName = decodeURIComponent(req.params.moduleName);
        const { q, options, ans } = req.body;
        const mod = await KidsModule.findOne({ moduleName });
        if (!mod) {
            return res.status(404).json({ success: false, message: 'Module not found' });
        }
        mod.questions.push({ q, options, ans: Number(ans) });
        await mod.save();
        res.json({ success: true, mod });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`RGCTC CBT Server running on port ${PORT}`);
});