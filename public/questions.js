// public/questions.js
const QUESTION_BANK = {
    courses: {
        "AI": {
            durationMinutes: 60,
            contents: {
                "AI Fundamentals": [
                    { q: "AI-এর পূর্ণরূপ কী?", options: ["Artificial Intelligence", "Auto Internet", "Automated Input", "Advanced Info"], ans: 0 },
                    { q: "কোনটি AI-এর একটি প্রধান শাখা?", options: ["Machine Learning", "MS Word", "Notepad", "Paint"], ans: 0 },
                    { q: "নিচের কোনটি একটি AI চ্যাটবট?", options: ["ChatGPT", "WinZip", "VLC", "Chrome"], ans: 0 },
                    { q: "AI-এর জনক হিসেবে কাকে গণ্য করা হয়?", options: ["John McCarthy", "Charles Babbage", "Bill Gates", "Mark Zuckerberg"], ans: 0 },
                    { q: "Natural Language Processing (NLP) কী নিয়ে কাজ করে?", options: ["মানুষের ভাষা", "শুধু ছবি", "শুধু অডিও", "হার্ডওয়্যার"], ans: 0 },
                    { q: "নিচের কোনটি ভয়েস অ্যাসিস্ট্যান্ট?", options: ["Siri", "MS Excel", "Calculator", "Tally"], ans: 0 },
                    { q: "কম্পিউটার ভিশন (Computer Vision) কিসের সাথে যুক্ত?", options: ["ছবি ও ভিডিও বিশ্লেষণ", "টাইপিং", "প্রিন্টিং", "নেটওয়ার্ক কেবল"], ans: 0 },
                    { q: "Supervised Learning-এ কী প্রয়োজন হয়?", options: ["Labeled Data", "শুধু হার্ডওয়্যার", "প্রিন্টার", "মডেম"], ans: 0 },
                    { q: "Turing Test কী পরীক্ষা করার জন্য ব্যবহৃত হয়?", options: ["মেশিনের বুদ্ধিমত্তা", "ইন্টারনেট স্পিড", "র‍্যামের ক্ষমতা", "মনিটরের রেজোলিউশন"], ans: 0 },
                    { q: "রোবোটিক্সে AI কীসের জন্য ব্যবহৃত হয়?", options: ["সিদ্ধান্ত গ্রহণ ও অটোমেশন", "শুধু রঙ করার জন্য", "তার জোড়া দিতে", "কোনোটিই নয়"], ans: 0 }
                ]
            }
        },
        "DOAP": {
            durationMinutes: 120, // 2 hours
            contents: {
                "Fundamental & Operating System": [
                    { q: "কম্পিউটারের মস্তিষ্ক কাকে বলা হয়?", options: ["CPU", "Monitor", "Mouse", "Keyboard"], ans: 0 },
                    { q: "RAM-এর পূর্ণরূপ কী?", options: ["Random Access Memory", "Read Access Memory", "Run All Memory", "Rapid Action Mode"], ans: 0 },
                    { q: "কোনটি একটি অপারেটিং সিস্টেম?", options: ["Windows 11", "MS Word", "Google Chrome", "Photoshop"], ans: 0 },
                    { q: "1 Byte সমান কত Bits?", options: ["8 Bits", "4 Bits", "16 Bits", "1024 Bits"], ans: 0 },
                    { q: "কোনটি ইনপুট ডিভাইস?", options: ["Keyboard", "Printer", "Monitor", "Speaker"], ans: 0 },
                    { q: "GUI-এর পূর্ণরূপ কী?", options: ["Graphical User Interface", "Global User Input", "General Unit Index", "Graphics Use Internet"], ans: 0 },
                    { q: "কম্পিউটারের স্থায়ী মেমোরি কোনটি?", options: ["ROM", "RAM", "Cache", "Register"], ans: 0 },
                    { q: "ফোল্ডারের ভেতরের ফোল্ডারকে কী বলে?", options: ["Sub-folder", "File", "Drive", "Icon"], ans: 0 },
                    { q: "ফাইল স্থায়ীভাবে ডিলিট করতে কোন শর্টকাট ব্যবহৃত হয়?", options: ["Shift + Delete", "Ctrl + D", "Alt + Delete", "Ctrl + X"], ans: 0 },
                    { q: "BIOS কোথায় সংরক্ষিত থাকে?", options: ["ROM চিপে", "RAM-এ", "হার্ডডিস্কে", "পেনড্রাইভে"], ans: 0 }
                ],
                "MS-Office": [
                    { q: "MS Word ফাইলের ডিফল্ট এক্সটেনশন কী?", options: [".docx", ".xlsx", ".pptx", ".txt"], ans: 0 },
                    { q: "MS Excel-এ ফর্মুলা কোন চিহ্ন দিয়ে শুরু হয়?", options: ["=", "+", "#", "@"], ans: 0 },
                    { q: "PowerPoint প্রেজেন্টেশনে নতুন স্লাইড নেওয়ার শর্টকাট কী?", options: ["Ctrl + M", "Ctrl + N", "Ctrl + S", "Ctrl + O"], ans: 0 },
                    { q: "MS Word-এ কপি করার শর্টকাট কী?", options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"], ans: 0 },
                    { q: "Excel-এ সারি (Row) এবং কলামের (Column) মিলনস্থলকে কী বলে?", options: ["Cell", "Box", "Sheet", "Grid"], ans: 0 },
                    { q: "কোন ফাংশনটি Excel-এ যোগফল বের করে?", options: ["SUM()", "ADD()", "TOTAL()", "COUNT()"], ans: 0 },
                    { q: "MS Word-এ Spell Check করার শর্টকাট কী?", options: ["F7", "F5", "F2", "F12"], ans: 0 },
                    { q: "Slide Show শুরু করার শর্টকাট কী?", options: ["F5", "F1", "F3", "F9"], ans: 0 },
                    { q: "MS Access কী ধরনের সফটওয়্যার?", options: ["DBMS (ডেটাবেস)", "ওয়ার্ড প্রসেসর", "স্প্রেডশিট", "ফটো এডিটর"], ans: 0 },
                    { q: "MS Word-এ Undo করার শর্টকাট কী?", options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + U", "Ctrl + A"], ans: 0 }
                ],
                "Internet": [
                    { q: "WWW-এর পূর্ণরূপ কী?", options: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"], ans: 0 },
                    { q: "ই-মেইলের পূর্ণরূপ কী?", options: ["Electronic Mail", "Easy Mail", "Express Mail", "Electric Mail"], ans: 0 },
                    { q: "কোনটি একটি ওয়েব ব্রাউজার?", options: ["Google Chrome", "MS Excel", "Windows", "Tally"], ans: 0 },
                    { q: "URL-এর পূর্ণরূপ কী?", options: ["Uniform Resource Locator", "Universal Read Link", "Uniform Read Locator", "User Resource Link"], ans: 0 },
                    { q: "ইন্টারনেট থেকে ফাইল নিজের কম্পিউটারে আনা কী বলে?", options: ["Downloading", "Uploading", "Browsing", "Surfing"], ans: 0 },
                    { q: "কোনটি সার্চ ইঞ্জিন?", options: ["Google", "WhatsApp", "Facebook", "Notepad"], ans: 0 },
                    { q: "HTTP-এর সাথে 'S' থাকলে তা কী বোঝায়?", options: ["Secure", "Speed", "Simple", "System"], ans: 0 },
                    { q: "ই-মেইলের সাথে ফাইল পাঠাতে কী ব্যবহৃত হয়?", options: ["Attachment", "Subject", "BCC", "Draft"], ans: 0 },
                    { q: "IP-এর পূর্ণরূপ কী?", options: ["Internet Protocol", "Internal Program", "Internet Process", "Input Protocol"], ans: 0 },
                    { q: "ওয়েবসাইটের প্রথম পেজকে কী বলে?", options: ["Home Page", "Last Page", "Index File", "Server Page"], ans: 0 }
                ],
                "Desktop Publishing": [
                    { q: "DTP-এর পূর্ণরূপ কী?", options: ["Desktop Publishing", "Data Text Processing", "Digital Type Print", "Desktop Printing"], ans: 0 },
                    { q: "Adobe Photoshop কী কাজের জন্য ব্যবহৃত হয়?", options: ["ইমেজ এডিটিং", "হিসাব নিকাশ", "ডেটাবেস", "কোডিং"], ans: 0 },
                    { q: "CorelDRAW প্রধানত কী ধরনের গ্রাফিক্স সফটওয়্যার?", options: ["Vector Graphics", "Raster Graphics", "Audio Editor", "Video Editor"], ans: 0 },
                    { q: "PageMaker-এর ডিফল্ট ফাইল এক্সটেনশন কী?", options: [".pmd", ".psd", ".cdr", ".docx"], ans: 0 },
                    { q: "প্রিন্টিং-এর জন্য কোন কালার মোড ব্যবহৃত হয়?", options: ["CMYK", "RGB", "HSB", "Grayscale"], ans: 0 },
                    { q: "Photoshop-এ লেয়ার (Layer) দেখতে কোন প্যানেল লাগে?", options: ["Layers Panel", "Color Panel", "Brush Panel", "Font Panel"], ans: 0 },
                    { q: "DPI-এর পূর্ণরূপ কী?", options: ["Dots Per Inch", "Data Per Inch", "Digital Print Index", "Dot Pixel Image"], ans: 0 },
                    { q: "পিক্সেল ভিত্তিক ছবিকে কী বলে?", options: ["Raster Image", "Vector Image", "3D Image", "Line Art"], ans: 0 },
                    { q: "Photoshop ফাইলের ডিফল্ট এক্সটেনশন কী?", options: [".psd", ".jpg", ".png", ".pdf"], ans: 0 },
                    { q: "কোন টুল দিয়ে ছবির অবাঞ্ছিত অংশ কাটা হয়?", options: ["Crop Tool", "Brush Tool", "Text Tool", "Hand Tool"], ans: 0 }
                ],
                "Tally with GST": [
                    { q: "GST-এর পূর্ণরূপ কী?", options: ["Goods and Services Tax", "General Sales Tax", "Global Service Tax", "Goods Supply Tax"], ans: 0 },
                    { q: "Tally-তে নতুন কোম্পানি তৈরি করতে কোন শর্টকাট লাগে?", options: ["Alt + F3", "F1", "F11", "F12"], ans: 0 },
                    { q: "Tally-তে Payment ভাউচারের শর্টকাট কী?", options: ["F5", "F4", "F6", "F8"], ans: 0 },
                    { q: "Tally-তে Sales ভাউচারের শর্টকাট কী?", options: ["F8", "F9", "F7", "F6"], ans: 0 },
                    { q: "একই রাজ্যের মধ্যে কেনাবেচায় কোন GST লাগে?", options: ["CGST ও SGST", "শুধু IGST", "শুধু VAT", "কোনোটিই নয়"], ans: 0 },
                    { q: "Tally-তে Contra ভাউচারের শর্টকাট কী?", options: ["F4", "F5", "F6", "F7"], ans: 0 },
                    { q: "Purchase ভাউচারের শর্টকাট কী?", options: ["F9", "F8", "F5", "F4"], ans: 0 },
                    { q: "GST চালু করতে কোন ফিচারে যেতে হয়?", options: ["F11 (Features)", "F12 (Configure)", "F2 (Date)", "F3"], ans: 0 },
                    { q: "Receipt ভাউচারের শর্টকাট কী?", options: ["F6", "F5", "F4", "F8"], ans: 0 },
                    { q: "এক রাজ্য থেকে অন্য রাজ্যে বিক্রির ক্ষেত্রে কোন GST লাগে?", options: ["IGST", "CGST", "SGST", "UTGST"], ans: 0 }
                ],
                "Hardware Concept": [
                    { q: "কম্পিউটারের মূল সার্কিট বোর্ডকে কী বলে?", options: ["Motherboard", "Keyboard", "SMPS", "Cabinet"], ans: 0 },
                    { q: "SMPS-এর কাজ কী?", options: ["পাওয়ার সাপ্লাই দেওয়া", "ডেটা সেভ করা", "শব্দ বের করা", "ছবি দেখানো"], ans: 0 },
                    { q: "SSD-এর পূর্ণরূপ কী?", options: ["Solid State Drive", "Super Speed Disk", "System Storage Device", "Static Solid Disk"], ans: 0 },
                    { q: "CPU ঠান্ডা রাখার জন্য কী ব্যবহার করা হয়?", options: ["Cooling Fan & Heat Sink", "Battery", "Speaker", "Cable"], ans: 0 },
                    { q: "USB-এর পূর্ণরূপ কী?", options: ["Universal Serial Bus", "Unified System Board", "Universal Speed Bus", "User Serial Base"], ans: 0 },
                    { q: "HDMI কেবল কী পরিবহন করে?", options: ["অডিও এবং ভিডিও উভয়ই", "শুধু অডিও", "শুধু বিদ্যুৎ", "শুধু ইন্টারনেট"], ans: 0 },
                    { q: "CMOS ব্যাটারির কাজ কী?", options: ["তারিখ ও সময় ধরে রাখা", "মনিটর চালানো", "প্রিন্ট করা", "গেম খেলা"], ans: 0 },
                    { q: "কোন পোর্টে ইন্টারনেট কেবল (LAN) লাগানো হয়?", options: ["RJ-45", "VGA", "PS/2", "HDMI"], ans: 0 },
                    { q: "হার্ডডিস্কের চেয়ে কোন স্টোরেজ দ্রুতগতির?", options: ["SSD", "Floppy", "CD-ROM", "DVD"], ans: 0 },
                    { q: "UPS কীসের জন্য ব্যবহৃত হয়?", options: ["বিদ্যুৎ গেলে ব্যাকআপ দিতে", "ভাইরাস মারতে", "ইন্টারনেট বাড়াতে", "টাইপিংয়ে"], ans: 0 }
                ],
                "Front Office Training": [
                    { q: "ফ্রন্ট অফিসে প্রথম কাজ কী?", options: ["অতিথিদের স্বাগত জানানো", "কম্পিউটার মেরামত", "রুম পরিষ্কার করা", "রান্না করা"], ans: 0 },
                    { q: "EPABX কীসের সাথে যুক্ত?", options: ["ইন্টারকম ও ফোন সিস্টেম", "প্রিন্টার", "স্ক্যানার", "ফটোশপ"], ans: 0 },
                    { q: "একজন রিসেপশনিস্টের প্রধান গুণ কোনটি?", options: ["ভালো যোগাযোগ দক্ষতা ও ভদ্রতা", "রাগী স্বভাব", "দেরি করে আসা", "কথা না বলা"], ans: 0 },
                    { q: "ভিজিটরদের তথ্য কোথায় লেখা হয়?", options: ["Visitor Register-এ", "হিসাব খাতায়", "নোটপ্যাডে", "ক্যালেন্ডারে"], ans: 0 },
                    { q: "অফিসিয়াল ফোন ধরার সঠিক নিয়ম কী?", options: ["সম্মানসহ অভিবাদন জানানো", "চুপ করে থাকা", "রেগে কথা বলা", "কেটে দেওয়া"], ans: 0 },
                    { q: "ফ্রন্ট অফিসকে প্রতিষ্ঠানের কী বলা হয়?", options: ["মুখ বা দর্পণ (Face of the organization)", "পেছনের দরজা", "স্টোর রুম", "কোনোটিই নয়"], ans: 0 },
                    { q: "ই-মেইল করার সময় বিষয়বস্তু কোথায় লিখতে হয়?", options: ["Subject লাইনে", "CC-তে", "BCC-তে", "Footer-এ"], ans: 0 },
                    { q: "Check-in এবং Check-out শব্দ দুটি কোথায় বেশি ব্যবহৃত হয়?", options: ["হোটেল ও ফ্রন্ট অফিসে", "স্কুলে", "বাজারে", "খেলার মাঠে"], ans: 0 },
                    { q: "গ্রাহকের অভিযোগ (Complaint) কীভাবে সমাধান করতে হয়?", options: ["শান্তভাবে শুনে দ্রুত ব্যবস্থা নেওয়া", "তর্ক করা", "উপেক্ষা করা", "ফোন কেটে দেওয়া"], ans: 0 },
                    { q: "অ্যাপয়েন্টমেন্ট শিডিউল রাখার জন্য কোন টুল ভালো?", options: ["Google Calendar / Diary", "Paint", "VLC Player", "Calculator"], ans: 0 }
                ]
            }
        },
        "CCA": {
            durationMinutes: 90, // 1h 30m
            contents: {
                "Fundamental of computer": [
                    { q: "কম্পিউটার শব্দের অর্থ কী?", options: ["গণনাকারী যন্ত্র", "খেলার যন্ত্র", "গান শোনার যন্ত্র", "লেখার যন্ত্র"], ans: 0 },
                    { q: "আধুনিক কম্পিউটারের জনক কে?", options: ["Charles Babbage", "Newton", "Einstein", "Edison"], ans: 0 },
                    { q: "ALU-এর পূর্ণরূপ কী?", options: ["Arithmetic Logic Unit", "Auto Logic Unit", "All Line Unit", "Array Logic Unit"], ans: 0 },
                    { q: "কোনটি আউটপুট ডিভাইস?", options: ["Monitor", "Mouse", "Scanner", "Microphone"], ans: 0 },
                    { q: "1 KB সমান কত Byte?", options: ["1024 Bytes", "1000 Bytes", "512 Bytes", "100 Bytes"], ans: 0 },
                    { q: "কম্পিউটারের মূল ভাষা কী?", options: ["Binary (0 ও 1)", "বাংলা", "ইংরেজি", "হিন্দি"], ans: 0 },
                    { q: "সফটওয়্যার কত প্রকার?", options: ["২ প্রকার (System ও Application)", "৫ প্রকার", "১ প্রকার", "১০ প্রকার"], ans: 0 },
                    { q: "হার্ডওয়্যার বলতে কী বোঝায়?", options: ["যন্ত্রাংশ যা ছোঁয়া যায়", "শুধু প্রোগ্রাম", "ইন্টারনেট", "ইমেইল"], ans: 0 },
                    { q: "Pen Drive কী ধরনের ডিভাইস?", options: ["Storage Device", "Input Device", "Output Device", "Processing Device"], ans: 0 },
                    { q: "প্রথম প্রজন্মের কম্পিউটারে কী ব্যবহৃত হতো?", options: ["Vacuum Tube", "Transistor", "IC", "Microprocessor"], ans: 0 }
                ],
                "Operating system (DOS, Windows)": [
                    { q: "DOS-এর পূর্ণরূপ কী?", options: ["Disk Operating System", "Data Operating System", "Digital OS", "Direct OS"], ans: 0 },
                    { q: "DOS-এ ডিরেক্টরি দেখার কমান্ড কী?", options: ["DIR", "MD", "CD", "RD"], ans: 0 },
                    { q: "DOS-এ নতুন ফোল্ডার তৈরি করার কমান্ড কী?", options: ["MD", "CD", "DEL", "CLS"], ans: 0 },
                    { q: "DOS-এ স্ক্রিন পরিষ্কার করার কমান্ড কী?", options: ["CLS", "CLEAR", "CLEAN", "EXIT"], ans: 0 },
                    { q: "Windows-এ সব ফাইল সিলেক্ট করার শর্টকাট কী?", options: ["Ctrl + A", "Ctrl + S", "Ctrl + C", "Ctrl + P"], ans: 0 },
                    { q: "Recycle Bin-এ কী জমা থাকে?", options: ["ডিলিট করা ফাইল", "নতুন ফাইল", "ভাইরাস", "সিস্টেম ফাইল"], ans: 0 },
                    { q: "Windows-এ Run ডায়ালগ বক্স খোলার শর্টকাট কী?", options: ["Win + R", "Win + E", "Win + D", "Win + L"], ans: 0 },
                    { q: "Windows Explorer খোলার শর্টকাট কী?", options: ["Win + E", "Win + X", "Win + S", "Win + I"], ans: 0 },
                    { q: "Taskbar সাধারণত স্ক্রিনের কোথায় থাকে?", options: ["নিচে", "উপরে", "মাঝখানে", "কোথাও না"], ans: 0 },
                    { q: "কম্পিউটার বন্ধ করার সঠিক প্রক্রিয়া কী?", options: ["Shut Down", "সরাসরি সুইচ বন্ধ", "রিস্টার্ট", "স্লিপ"], ans: 0 }
                ],
                "MS OFFICE (Word, Excel, PowerPoint, Access)": [
                    { q: "MS Word-এ বোল্ড (Bold) করার শর্টকাট কী?", options: ["Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + P"], ans: 0 },
                    { q: "MS Word-এ প্রিন্ট করার শর্টকাট কী?", options: ["Ctrl + P", "Ctrl + S", "Ctrl + O", "Ctrl + F"], ans: 0 },
                    { q: "Excel-এ একটি ওয়ার্কবুকে কী থাকে?", options: ["একাধিক Worksheet", "শুধু ছবি", "শুধু অডিও", "ভিডিও"], ans: 0 },
                    { q: "Excel-এ গড় (Average) বের করার ফর্মুলা কী?", options: ["=AVERAGE()", "=AVG()", "=MEAN()", "=SUM()"], ans: 0 },
                    { q: "PowerPoint ফাইলের এক্সটেনশন কী?", options: [".pptx", ".docx", ".xlsx", ".accdb"], ans: 0 },
                    { q: "MS Access-এ ডেটা কোথায় সংরক্ষিত থাকে?", options: ["Table-এ", "Slide-এ", "Page-এ", "Chart-এ"], ans: 0 },
                    { q: "MS Word-এ পেজের ওপরের অংশকে কী বলে?", options: ["Header", "Footer", "Margin", "Border"], ans: 0 },
                    { q: "Excel-এ কলামগুলো কী দিয়ে চিহ্নিত হয়?", options: ["A, B, C...", "1, 2, 3...", "I, II, III...", "কোনোটিই নয়"], ans: 0 },
                    { q: "MS Word-এ Save করার শর্টকাট কী?", options: ["Ctrl + S", "Ctrl + V", "Ctrl + W", "Ctrl + Q"], ans: 0 },
                    { q: "PowerPoint-এ অ্যানিমেশন কিসের ওপর দেওয়া হয়?", options: ["স্লাইডের টেক্সট বা অবজেক্টে", "হার্ডডিস্কে", "কিবোর্ডে", "মাউসে"], ans: 0 }
                ],
                "Internet (Email, Online searching, Downloading, Chatting, Online booking)": [
                    { q: "ই-মেইল অ্যাকাউন্ট খুলতে কোনটি প্রয়োজন?", options: ["Username ও Password", "শুধু ছবি", "প্রিন্টার", "স্ক্যানার"], ans: 0 },
                    { q: "CC-এর পূর্ণরূপ কী?", options: ["Carbon Copy", "Clear Copy", "Color Copy", "Computer Copy"], ans: 0 },
                    { q: "BCC-এর পূর্ণরূপ কী?", options: ["Blind Carbon Copy", "Basic Carbon Copy", "Back Carbon Copy", "Big Carbon Copy"], ans: 0 },
                    { q: "অনলাইনে ট্রেনের টিকিট কাটার ভারতের সরকারি ওয়েবসাইট কোনটি?", options: ["IRCTC", "Flipkart", "Amazon", "YouTube"], ans: 0 },
                    { q: "ইন্টারনেটে রিয়েল-টাইম মেসেজ আদান-প্রদানকে কী বলে?", options: ["Chatting", "Printing", "Formatting", "Scanning"], ans: 0 },
                    { q: "কোনো ফাইল সার্ভারে পাঠানোকে কী বলে?", options: ["Uploading", "Downloading", "Deleting", "Copying"], ans: 0 },
                    { q: "অবাঞ্ছিত ই-মেইলকে কী বলা হয়?", options: ["Spam", "Inbox", "Sent", "Draft"], ans: 0 },
                    { q: "ইন্টারনেট সংযোগের জন্য কোন ডিভাইসটি ব্যবহৃত হয়?", options: ["Modem / Router", "Printer", "Joystick", "Plotter"], ans: 0 },
                    { q: "OTP-এর পূর্ণরূপ কী?", options: ["One Time Password", "Online Time Pass", "Open Text Protocol", "One Text Pin"], ans: 0 },
                    { q: "Google Drive কী ধরনের সেবা?", options: ["Cloud Storage", "Antivirus", "Browser", "OS"], ans: 0 }
                ]
            }
        },
        "DCA": {
            durationMinutes: 90, // 1h 30m
            contents: {
                "Fundamental & Operating System": [
                    { q: "LCD-এর পূর্ণরূপ কী?", options: ["Liquid Crystal Display", "Light Color Display", "Low Crystal Data", "Laser Clear Display"], ans: 0 },
                    { q: "MICR কোথায় ব্যবহৃত হয়?", options: ["ব্যাংকে চেক পড়তে", "হাসপাতালে", "দোকানে", "গেম খেলতে"], ans: 0 },
                    { q: "Linux কী ধরনের অপারেটিং সিস্টেম?", options: ["Open Source", "Paid Only", "Mobile Only", "Virus"], ans: 0 },
                    { q: "Notepad কী ধরনের প্রোগ্রাম?", options: ["Text Editor", "Browser", "Database", "Spreadsheet"], ans: 0 },
                    { q: "1 GB সমান কত MB?", options: ["1024 MB", "512 MB", "100 MB", "2048 MB"], ans: 0 },
                    { q: "Control Panel-এর কাজ কী?", options: ["সিস্টেম সেটিংস পরিবর্তন করা", "গান শোনা", "ছবি আঁকা", "ইমেইল করা"], ans: 0 },
                    { q: "কোনটি ওপেন সোর্স নয়?", options: ["Windows", "Linux", "Ubuntu", "LibreOffice"], ans: 0 },
                    { q: "ভাইরাস কী?", options: ["ক্ষতিকর প্রোগ্রাম", "হার্ডওয়্যার", "ইন্টারনেট", "অ্যান্টিভাইরাস"], ans: 0 },
                    { q: "ফাইল রিনেম করার শর্টকাট কী?", options: ["F2", "F5", "F1", "F12"], ans: 0 },
                    { q: "কম্পিউটার রিস্টার্ট করলে তাকে কী বলে?", options: ["Warm Booting", "Cold Booting", "Formatting", "Installing"], ans: 0 }
                ],
                "MS Office (MS Word, MS Excel, MS PowerPoint, MS Access)": [
                    { q: "MS Word-এ Find & Replace-এর শর্টকাট কী?", options: ["Ctrl + H", "Ctrl + F", "Ctrl + G", "Ctrl + R"], ans: 0 },
                    { q: "MS Excel-এ সারিগুলো (Rows) কী দিয়ে চিহ্নিত হয়?", options: ["1, 2, 3...", "A, B, C...", "Symbol", "Color"], ans: 0 },
                    { q: "PowerPoint-এ নতুন প্রেজেন্টেশন নেওয়ার শর্টকাট কী?", options: ["Ctrl + N", "Ctrl + M", "Ctrl + S", "Ctrl + P"], ans: 0 },
                    { q: "MS Access-এ Primary Key-এর কাজ কী?", options: ["প্রতিটি রেকর্ডকে ইউনিকভাবে চিহ্নিত করা", "রঙ বদলানো", "প্রিন্ট করা", "ডিলিট করা"], ans: 0 },
                    { q: "Excel-এ সবচেয়ে বড় সংখ্যা বের করার ফর্মুলা কোনটি?", options: ["=MAX()", "=MIN()", "=SUM()", "=COUNT()"], ans: 0 },
                    { q: "MS Word-এ Underline করার শর্টকাট কী?", options: ["Ctrl + U", "Ctrl + B", "Ctrl + I", "Ctrl + L"], ans: 0 },
                    { q: "MS Word-এ Justify Alignment-এর শর্টকাট কী?", options: ["Ctrl + J", "Ctrl + E", "Ctrl + L", "Ctrl + R"], ans: 0 },
                    { q: "Excel ফাইলের এক্সটেনশন কী?", options: [".xlsx", ".docx", ".pptx", ".pdf"], ans: 0 },
                    { q: "PowerPoint-এ একটি স্লাইড থেকে অন্য স্লাইডে যাওয়ার এফেক্টকে কী বলে?", options: ["Transition", "Animation", "Design", "Layout"], ans: 0 },
                    { q: "MS Access-এ Query কীসের জন্য ব্যবহৃত হয়?", options: ["ডেটা খোঁজা ও ফিল্টার করতে", "ছবি আঁকতে", "স্লাইড বানাতে", "গান বাজাতে"], ans: 0 }
                ],
                "Internet": [
                    { q: "Wi-Fi-এর পূর্ণরূপ কী?", options: ["Wireless Fidelity", "Wide Fiber", "Web File", "Wired Fidelity"], ans: 0 },
                    { q: "LAN-এর পূর্ণরূপ কী?", options: ["Local Area Network", "Large Area Network", "Line Area Net", "Long Access Network"], ans: 0 },
                    { q: "ISP-এর পূর্ণরূপ কী?", options: ["Internet Service Provider", "Internal System Port", "Input Speed Protocol", "Internet Secure Page"], ans: 0 },
                    { q: "ই-কমার্স (E-commerce) বলতে কী বোঝায়?", options: ["অনলাইনে কেনাবেচা", "ই-মেইল পাঠানো", "চ্যাটিং করা", "গেম খেলা"], ans: 0 },
                    { q: "ওয়েব ব্রাউজারে আগের পেজে ফিরতে কী ক্লিক করতে হয়?", options: ["Back Button", "Forward Button", "Refresh", "Home"], ans: 0 },
                    { q: "ডোমেইন নেম '.edu' কী নির্দেশ করে?", options: ["শিক্ষা প্রতিষ্ঠান", "বাণিজ্যিক সংস্থা", "সরকারি সংস্থা", "সামরিক বাহিনী"], ans: 0 },
                    { q: "কোনটি সোশ্যাল মিডিয়া?", options: ["Facebook", "MS Word", "Notepad", "Excel"], ans: 0 },
                    { q: "ইন্টারনেট নিরাপত্তা দেয় কোনটি?", options: ["Firewall", "Paint", "WordPad", "Calculator"], ans: 0 },
                    { q: "সার্চ করার জন্য কোনটি ব্যবহৃত হয়?", options: ["Search Engine", "Media Player", "Zip Software", "Tally"], ans: 0 },
                    { q: "HTTPS-এ কোন পোর্ট নম্বর ব্যবহৃত হয়?", options: ["443", "80", "21", "25"], ans: 0 }
                ],
                "HTML": [
                    { q: "HTML-এর পূর্ণরূপ কী?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperText Multi Language", "Home Tool Markup Language"], ans: 0 },
                    { q: "HTML-এ সবচেয়ে বড় হেডিং ট্যাগ কোনটি?", options: ["<h1>", "<h6>", "<head>", "<big>"], ans: 0 },
                    { q: "নতুন লাইনে যাওয়ার জন্য কোন ট্যাগ ব্যবহৃত হয়?", options: ["<br>", "<lb>", "<break>", "<nl>"], ans: 0 },
                    { q: "হাইপারলিংক তৈরি করতে কোন ট্যাগ লাগে?", options: ["<a>", "<link>", "<href>", "<url>"], ans: 0 },
                    { q: "ছবি যুক্ত করতে কোন ট্যাগ ব্যবহৃত হয়?", options: ["<img>", "<image>", "<pic>", "<src>"], ans: 0 },
                    { q: "টেক্সট বোল্ড করার HTML ট্যাগ কোনটি?", options: ["<b> বা <strong>", "<bold>", "<bl>", "<dark>"], ans: 0 },
                    { q: "HTML টেবিলে নতুন সারি (Row) তৈরির ট্যাগ কী?", options: ["<tr>", "<td>", "<th>", "<table>"], ans: 0 },
                    { q: "HTML ডকুমেন্টের এক্সটেনশন কী?", options: [".html", ".doc", ".exe", ".css"], ans: 0 },
                    { q: "ক্রমযুক্ত তালিকা (Ordered List) তৈরির ট্যাগ কী?", options: ["<ol>", "<ul>", "<li>", "<dl>"], ans: 0 },
                    { q: "HTML-এ মূল কন্টেন্ট কোন ট্যাগের ভেতরে থাকে?", options: ["<body>", "<head>", "<title>", "<meta>"], ans: 0 }
                ]
            }
        }
    },
    kids: {
        "MODULE 1": {
            durationMinutes: 60, // 1h (target 50 questions, currently 10 sample)
            questions: [
                { q: "কম্পিউটারের কোন অংশটি টিভির মতো দেখতে?", options: ["Monitor", "Mouse", "Keyboard", "CPU"], ans: 0 },
                { q: "ইঁদুরের মতো দেখতে কোন ডিভাইসটি?", options: ["Mouse", "Monitor", "Speaker", "Printer"], ans: 0 },
                { q: "কিবোর্ডে টাইপ করার জন্য কী থাকে?", options: ["Keys (বোতাম)", "চাকা", "স্ক্রিন", "পাতা"], ans: 0 },
                { q: "কম্পিউটারের ব্রেইন কোনটি?", options: ["CPU", "Mouse", "Monitor", "Printer"], ans: 0 },
                { q: "গান শোনার জন্য কোনটি ব্যবহার করি?", options: ["Speaker", "Keyboard", "Mouse", "Scanner"], ans: 0 },
                { q: "কাগজে প্রিন্ট বের করতে কোনটি লাগে?", options: ["Printer", "Monitor", "Mouse", "UPS"], ans: 0 },
                { q: "মাউসে সাধারণত কয়টি বাটন থাকে?", options: ["২টি বা ৩টি", "১০টি", "২০টি", "১টিও না"], ans: 0 },
                { q: "সবচেয়ে লম্বা কি (Key) কোনটি?", options: ["Spacebar", "Enter", "Shift", "Ctrl"], ans: 0 },
                { q: "ছবি আঁকার জন্য ছোটরা কোন সফটওয়্যার ব্যবহার করে?", options: ["MS Paint", "Excel", "Tally", "Access"], ans: 0 },
                { q: "কম্পিউটার কিসের সাহায্যে চলে?", options: ["বিদ্যুৎ (Electricity)", "জল", "বাতাস", "কাঠ"], ans: 0 }
            ]
        },
        "MODULE 2": {
            durationMinutes: 60,
            questions: [
                { q: "MS Paint-এ রঙ ভরার জন্য কোন টুল লাগে?", options: ["Fill with color (বালতি)", "Pencil", "Eraser", "Text"], ans: 0 },
                { q: "ভুল আঁকা মুছতে কোন টুল ব্যবহার করি?", options: ["Eraser", "Brush", "Line", "Oval"], ans: 0 },
                { q: "বড় হাতের অক্ষর (Capital Letter) লিখতে কোন কি (Key) লাগে?", options: ["Caps Lock", "Spacebar", "Enter", "Esc"], ans: 0 },
                { q: "পরের লাইনে যেতে কোন কি (Key) চাপি?", options: ["Enter", "Backspace", "Delete", "Alt"], ans: 0 },
                { q: "বাম দিকের অক্ষর মুছতে কোন কি লাগে?", options: ["Backspace", "Enter", "Shift", "Tab"], ans: 0 },
                { q: "গোল আঁকতে কোন শেপ (Shape) লাগে?", options: ["Oval", "Rectangle", "Triangle", "Line"], ans: 0 },
                { q: "কম্পিউটার চালু হলে প্রথম যে স্ক্রিন আসে তাকে কী বলে?", options: ["Desktop", "Laptop", "Book", "Board"], ans: 0 },
                { q: "ডেস্কটপের ছোট ছোট ছবিগুলোকে কী বলে?", options: ["Icons", "Stars", "Dots", "Lines"], ans: 0 },
                { q: "ফাইল সেভ করার জন্য কোন শর্টকাট লাগে?", options: ["Ctrl + S", "Ctrl + C", "Ctrl + V", "Ctrl + Z"], ans: 0 },
                { q: "মাউস নাড়ালে স্ক্রিনে যে তীর চিহ্ন নড়ে তাকে কী বলে?", options: ["Pointer / Cursor", "Pen", "Stick", "Key"], ans: 0 }
            ]
        },
        "MODULE 3": {
            durationMinutes: 60,
            questions: [
                { q: "WordPad বা Notepad কীসের জন্য ব্যবহৃত হয়?", options: ["লেখার জন্য", "গান শোনার জন্য", "ছবি তোলার জন্য", "হিসাবের জন্য"], ans: 0 },
                { q: "কিবোর্ডে সংখ্যা (0-9) লেখা বাটনগুলোকে কী বলে?", options: ["Number Keys", "Alphabet Keys", "Arrow Keys", "Spacebar"], ans: 0 },
                { q: "উপরে-নিচে, ডানে-বামে যাওয়ার বাটনগুলোকে কী বলে?", options: ["Arrow Keys", "Function Keys", "Enter Key", "Shift Key"], ans: 0 },
                { q: "ফাইল রাখার হলুদ রঙের বাক্সকে কী বলে?", options: ["Folder", "Icon", "Paint", "Window"], ans: 0 },
                { q: "কম্পিউটারের কাজ শেষ হলে কী করতে হয়?", options: ["Shut Down", "তার টেনে দেওয়া", "জোরে চাপ দেওয়া", "চলে যাওয়া"], ans: 0 },
                { q: "অঙ্ক করার জন্য কম্পিউটারের কোন অ্যাপ ব্যবহার করি?", options: ["Calculator", "Paint", "VLC", "Chrome"], ans: 0 },
                { q: "একই জিনিস দুবার দ্রুত ক্লিক করাকে কী বলে?", options: ["Double Click", "Right Click", "Scroll", "Drag"], ans: 0 },
                { q: "কিবোর্ডে A থেকে Z পর্যন্ত বাটনগুলোকে কী বলে?", options: ["Alphabet Keys", "Number Keys", "Arrow Keys", "Special Keys"], ans: 0 },
                { q: "কোনটি হাতে ধরে বহন করা যায় এমন কম্পিউটার?", options: ["Laptop", "Desktop", "Monitor", "Printer"], ans: 0 },
                { q: "ইন্টারনেট দিয়ে আমরা কী করতে পারি?", options: ["তথ্য খুঁজতে ও ভিডিও দেখতে", "ভাত রান্না করতে", "জামা কাচতে", "ঘুমাতে"], ans: 0 }
            ]
        }
    }
};