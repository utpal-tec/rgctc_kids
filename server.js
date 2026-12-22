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

// 1. Registration Schema (Course + Kids)
const registrationSchema = new mongoose.Schema({
    regNo: { type: String, unique: true, sparse: true, trim: true },
    name: { type: String, required: true, trim: true },
    fatherName: { type: String, default: '' },
    course: { type: String, default: '' },
    dob: { type: String, default: '' },
    rollNo: { type: String, default: '', trim: true },
    moduleName: { type: String, default: '' },
    section: { type: String, enum: ['Course', 'Kids'], required: true },
    createdAt: { type: Date, default: Date.now }
});
const Registration = mongoose.model('Registration', registrationSchema);

// 2. Exam Attempt / Result Schema (Started + Completed)
const examAttemptSchema = new mongoose.Schema({
    regNo: { type: String, default: '' },
    name: { type: String, required: true },
    meta: { type: String, default: '' },
    section: { type: String, enum: ['Course', 'Kids'], required: true },
    courseOrModule: { type: String, required: true },
    status: { type: String, enum: ['Started', 'Completed'], default: 'Started' },
    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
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

// ---------------- REGISTRATION & LOGIN ----------------

// Course Student Registration (Blocks duplicate SAME course; allows DIFFERENT course)
app.post('/api/register', async (req, res) => {
    try {
        const name = (req.body.name || '').trim();
        const fatherName = (req.body.fatherName || '').trim();
        const course = (req.body.course || '').trim();
        const dob = (req.body.dob || '').trim();

        if (!name || !fatherName || !course || !dob) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        const existing = await Registration.findOne({
            section: 'Course',
            name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
            fatherName: new RegExp(`^${escapeRegex(fatherName)}$`, 'i'),
            dob,
            course
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: `You are already registered for ${course}! Your Registration No: ${existing.regNo}`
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

// Course CBT Exam Login (Blocks if already Completed for this Reg No)
app.post('/api/course-login', async (req, res) => {
    try {
        const regNo = (req.body.regNo || '').trim().toUpperCase();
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
                regNo: student.regNo,
                name: student.name,
                fatherName: student.fatherName,
                course: student.course,
                dob: student.dob
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Kids Student Registration (Blocks duplicate SAME module; allows DIFFERENT module)
app.post('/api/register-kids', async (req, res) => {
    try {
        const name = (req.body.name || '').trim();
        const rollNo = (req.body.rollNo || '').trim();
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

// Kids Login (Blocks if already Completed for this Name + Roll + Module)
app.get('/api/kids-login', async (req, res) => {
    try {
        const name = (req.query.name || '').trim();
        const rollNo = (req.query.rollNo || '').trim();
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

        res.json({ success: true, student });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ---------------- EXAM START & SUBMISSION ----------------

app.post('/api/start-exam', async (req, res) => {
    try {
        const { regNo, name, meta, section, courseOrModule, total } = req.body;
        const normalizedSection = section === 'Kids' ? 'Kids' : 'Course';

        const attempt = await ExamAttempt.create({
            regNo: regNo || '',
            name: (name || '').trim(),
            meta: meta || '',
            section: normalizedSection,
            courseOrModule: courseOrModule || 'General',
            status: 'Started',
            score: 0,
            total: Number(total) || 0,
            startedAt: new Date()
        });
        res.json({ success: true, attemptId: attempt._id });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.post('/api/submit-exam', async (req, res) => {
    try {
        const { attemptId, regNo, name, meta, section, courseOrModule, score, total } = req.body;
        const normalizedSection = section === 'Kids' ? 'Kids' : 'Course';

        if (attemptId) {
            const updated = await ExamAttempt.findByIdAndUpdate(
                attemptId,
                {
                    status: 'Completed',
                    score: Number(score) || 0,
                    total: Number(total) || 0,
                    submittedAt: new Date()
                },
                { new: true }
            );
            if (updated) {
                return res.json({ success: true, id: updated._id });
            }
        }

        const entry = await ExamAttempt.create({
            regNo: regNo || '',
            name: (name || '').trim(),
            meta: meta || '',
            section: normalizedSection,
            courseOrModule: courseOrModule || 'General',
            status: 'Completed',
            score: Number(score) || 0,
            total: Number(total) || 0,
            submittedAt: new Date()
        });
        res.json({ success: true, id: entry._id });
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