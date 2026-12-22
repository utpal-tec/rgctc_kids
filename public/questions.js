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
                    { q: "Which component is known as the brain of a computer?", options: ["RAM", "CPU", "Hard Disk", "Monitor"], ans: 1 },
                    { q: "Which unit of the CPU performs arithmetic and logical operations?", options: ["Control Unit", "Memory Unit", "ALU", "Input Unit"], ans: 2 },
                    { q: "Which type of memory loses its data when the power is turned off?", options: ["ROM", "RAM", "SSD", "Hard Disk"], ans: 1 },
                    { q: "Which of the following is an example of non-volatile memory?", options: ["RAM", "Cache", "ROM", "Register"], ans: 2 },
                    { q: "What is the primary function of the Control Unit (CU)?", options: ["Store permanent data", "Perform calculations", "Control and coordinate computer operations", "Display information"], ans: 2 },
                    { q: "Which number system is directly understood by a computer?", options: ["Decimal", "Binary", "Octal", "Hexadecimal"], ans: 1 },
                    { q: "How many bits are there in one byte?", options: ["4 bits", "8 bits", "16 bits", "32 bits"], ans: 1 },
                    { q: "Which of the following is the fastest memory in a computer?", options: ["Hard Disk", "RAM", "Cache Memory", "DVD"], ans: 2 },
                    { q: "Which device is used to convert digital documents into printed form?", options: ["Scanner", "Monitor", "Printer", "Joystick"], ans: 2 },
                    { q: "Which of the following is an example of secondary storage?", options: ["Register", "Cache Memory", "RAM", "SSD"], ans: 3 },
                    { q: "What is the main function of an Operating System?", options: ["Create graphics only", "Manage computer hardware and software resources", "Browse websites only", "Perform calculations only"], ans: 1 },
                    { q: "Which of the following is an open-source Operating System?", options: ["Windows", "Linux", "MS-DOS", "macOS"], ans: 1 },
                    { q: "What is the process of starting a computer and loading its Operating System called?", options: ["Formatting", "Booting", "Debugging", "Scanning"], ans: 1 },
                    { q: "Which part of an Operating System is responsible for managing system resources?", options: ["Kernel", "Desktop Wallpaper", "Recycle Bin", "Taskbar"], ans: 0 },
                    { q: "Which of the following is a command-line based Operating System?", options: ["Windows 11", "Android", "MS-DOS", "macOS"], ans: 2 },
                    { q: "What is multitasking in an Operating System?", options: ["Running multiple tasks seemingly at the same time", "Deleting multiple files", "Using multiple keyboards", "Installing multiple monitors"], ans: 0 },
                    { q: "Which memory management technique uses disk space as an extension of RAM?", options: ["Formatting", "Virtual Memory", "ROM", "Cache Memory"], ans: 1 },
                    { q: "What is the purpose of a device driver?", options: ["To create documents", "To help the Operating System communicate with hardware devices", "To remove viruses", "To increase screen brightness"], ans: 1 },
                    { q: "Which file system is commonly used by modern Windows operating systems?", options: ["FAT12", "NTFS", "EXT4", "HFS+"], ans: 1 },
                    { q: "What does GUI stand for?", options: ["General User Internet", "Graphical User Interface", "Global Utility Interface", "Graphic Universal Input"], ans: 1 },
                    { q: "Which of the following is responsible for managing files and directories?", options: ["File System", "ALU", "Compiler", "BIOS"], ans: 0 },
                    { q: "What is the main purpose of BIOS or UEFI during computer startup?", options: ["Edit documents", "Initialize hardware and start the boot process", "Connect to social media", "Create spreadsheets"], ans: 1 },
                    { q: "What is a process in an Operating System?", options: ["A program in execution", "A deleted file", "A storage device", "A type of keyboard"], ans: 0 },
                    { q: "Which scheduling algorithm executes processes in the order they arrive?", options: ["Round Robin", "Shortest Job First", "First Come First Served", "Priority Scheduling"], ans: 2 },
                    { q: "What is a deadlock in an Operating System?", options: ["A computer shutdown", "A situation where processes wait indefinitely for resources held by each other", "A deleted operating system", "A type of computer virus"], ans: 1 }
                ],
                "MS-Office": [
                    { q: "Which shortcut key is used to create a new document in MS Word?", options: ["Ctrl + O", "Ctrl + N", "Ctrl + S", "Ctrl + P"], ans: 1 },

                    { q: "Which feature is used to create multiple personalized letters in MS Word?", options: ["WordArt", "Mail Merge", "AutoCorrect", "Track Changes"], ans: 1 },

                    { q: "Which shortcut key is used to check spelling and grammar in MS Word?", options: ["F5", "F7", "F2", "F12"], ans: 1 },

                    { q: "Which alignment makes text even along both the left and right margins?", options: ["Left", "Right", "Center", "Justify"], ans: 3 },

                    { q: "Which feature is used to automatically generate a list of headings with page numbers?", options: ["Table of Contents", "WordArt", "Mail Merge", "Page Break"], ans: 0 },

                    { q: "Which shortcut key is used to insert a page break in MS Word?", options: ["Ctrl + Enter", "Ctrl + Shift", "Alt + Enter", "Shift + Enter"], ans: 0 },

                    { q: "Which option is used to display text at the top of every page?", options: ["Footer", "Header", "Margin", "Watermark"], ans: 1 },

                    { q: "What is the default file extension of a modern MS Word document?", options: [".xlsx", ".pptx", ".docx", ".txt"], ans: 2 },

                    { q: "Which feature records changes made by different users in a document?", options: ["AutoSave", "Track Changes", "Find and Replace", "Page Layout"], ans: 1 },

                    { q: "Which shortcut key opens the Find and Replace dialog box in MS Word?", options: ["Ctrl + F", "Ctrl + H", "Ctrl + R", "Ctrl + G"], ans: 1 },

                    { q: "In MS Excel, which symbol is used to begin a formula?", options: ["+", "#", "=", "$"], ans: 2 },

                    { q: "Which Excel function is used to calculate the average of a range of numbers?", options: ["SUM()", "COUNT()", "AVERAGE()", "MAX()"], ans: 2 },

                    { q: "Which function counts cells containing numbers in Excel?", options: ["COUNTA()", "COUNT()", "SUM()", "COUNTIF()"], ans: 1 },

                    { q: "Which Excel function returns the smallest value in a range?", options: ["MAX()", "MIN()", "LOWER()", "SMALLTEXT()"], ans: 1 },

                    { q: "What is the intersection of a row and a column called in Excel?", options: ["Table", "Range", "Cell", "Worksheet"], ans: 2 },

                    { q: "Which symbol is used in an absolute cell reference in Excel?", options: ["#", "@", "$", "&"], ans: 2 },

                    { q: "Which Excel function is used to test a condition and return different results?", options: ["SUM()", "IF()", "COUNT()", "ROUND()"], ans: 1 },

                    { q: "Which feature is used to arrange data in ascending or descending order in Excel?", options: ["Filter", "Sort", "Freeze Panes", "Merge Cells"], ans: 1 },

                    { q: "Which Excel feature displays only the records that meet specified conditions?", options: ["Sorting", "Filtering", "Formatting", "Validation"], ans: 1 },

                    { q: "Which chart is most suitable for showing trends over time in Excel?", options: ["Pie Chart", "Line Chart", "Doughnut Chart", "Radar Chart"], ans: 1 },

                    { q: "Which shortcut key starts a Slide Show from the beginning in PowerPoint?", options: ["F2", "F5", "F7", "F12"], ans: 1 },

                    { q: "Which PowerPoint feature controls the visual effect when moving from one slide to another?", options: ["Animation", "Transition", "Formatting", "Alignment"], ans: 1 },

                    { q: "Which feature allows you to apply the same design to all slides in PowerPoint?", options: ["Slide Master", "Slide Sorter", "Animation Pane", "Notes Page"], ans: 0 },

                    { q: "Which PowerPoint view is used to rearrange slides easily?", options: ["Normal View", "Slide Sorter View", "Reading View", "Outline View"], ans: 1 },

                    { q: "What is the default file extension of a modern PowerPoint presentation?", options: [".docx", ".xlsx", ".pptx", ".accdb"], ans: 2 }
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
                { q: "কম্পিউটার কী?", options: ["একটি খেলনা", "একটি ইলেকট্রনিক যন্ত্র", "একটি বই", "একটি কলম"], ans: 1 },
                { q: "কম্পিউটারের জনক কাকে বলা হয়?", options: ["চার্লস ব্যাবেজ", "নিউটন", "আইনস্টাইন", "বিল গেটস"], ans: 0 },
                { q: "কম্পিউটারের মস্তিষ্ক কাকে বলা হয়?", options: ["মনিটর", "কিবোর্ড", "CPU", "মাউস"], ans: 2 },
                { q: "কম্পিউটারের মাধ্যমে কী করা যায়?", options: ["গান শোনা", "ছবি আঁকা", "হিসাব করা", "উপরের সবকটি"], ans: 3 },
                { q: "কম্পিউটার চালানোর জন্য কী প্রয়োজন?", options: ["বিদ্যুৎ", "জল", "বাতাস", "মাটি"], ans: 0 },
                { q: "কম্পিউটারের প্রধান কাজ কী?", options: ["তথ্য গ্রহণ ও প্রক্রিয়াকরণ", "রান্না করা", "ঘুমানো", "হাঁটা"], ans: 0 },
                { q: "কম্পিউটার সাধারণত কোথায় ব্যবহৃত হয়?", options: ["স্কুলে", "অফিসে", "হাসপাতালে", "উপরের সবকটি"], ans: 3 },
                { q: "কম্পিউটার দ্রুত কাজ করতে পারে কি?", options: ["হ্যাঁ", "না", "শুধু সকালে", "শুধু রাতে"], ans: 0 },
                { q: "কম্পিউটারের প্রধান দুটি অংশ কী?", options: ["Hardware ও Software", "বই ও খাতা", "টেবিল ও চেয়ার", "কলম ও পেন্সিল"], ans: 0 },
                { q: "কম্পিউটারে ভুল তথ্য দিলে কী হতে পারে?", options: ["ভুল ফলাফল", "সঠিক ফলাফল", "কম্পিউটার উড়ে যাবে", "কিছুই হবে না"], ans: 0 },
                { q: "কম্পিউটারের একটি সুবিধা কী?", options: ["দ্রুত কাজ করে", "ক্লান্ত হয়", "ঘুমায়", "খাবার খায়"], ans: 0 },
                { q: "প্রথম দিকের গণনার যন্ত্রের নাম কী?", options: ["অ্যাবাকাস", "মনিটর", "মাউস", "প্রিন্টার"], ans: 0 },
                { q: "কম্পিউটার কি বিশ্রাম ছাড়া কাজ করতে পারে?", options: ["পারে", "পারে না", "শুধু এক ঘণ্টা", "শুধু দশ মিনিট"], ans: 0 },
                { q: "কম্পিউটারে ছবি আঁকার জন্য কোন সফটওয়্যার ব্যবহার করা যায়?", options: ["Paint", "Calculator", "Notepad", "Clock"], ans: 0 },
                { q: "মনিটর দেখতে কেমন?", options: ["টেলিভিশনের মতো", "বইয়ের মতো", "কলমের মতো", "ঘড়ির মতো"], ans: 0 },
                { q: "কম্পিউটারে টাইপ করার জন্য কী ব্যবহার করা হয়?", options: ["Mouse", "Keyboard", "Monitor", "Speaker"], ans: 1 },
                { q: "মাউস কী ধরনের যন্ত্র?", options: ["Input Device", "Output Device", "Storage Device", "Power Device"], ans: 0 },
                { q: "স্পিকার কী কাজে লাগে?", options: ["শব্দ শোনাতে", "লেখা লিখতে", "ছবি ছাপাতে", "হিসাব করতে"], ans: 0 },
                { q: "কিবোর্ডে অক্ষর লেখার জন্য কোন কী ব্যবহার করা হয়?", options: ["Alphabet Keys", "Function Keys", "Arrow Keys", "Number Keys"], ans: 0 },
                { q: "Enter কী-এর কাজ কী?", options: ["নতুন লাইন শুরু করা বা নির্দেশ কার্যকর করা", "কম্পিউটার বন্ধ করা", "শব্দ কমানো", "ছবি আঁকা"], ans: 0 },
                { q: "Spacebar কী-এর কাজ কী?", options: ["ফাঁকা জায়গা তৈরি করা", "লেখা মুছে ফেলা", "কম্পিউটার বন্ধ করা", "ছবি তোলা"], ans: 0 },
                { q: "Backspace কী-এর কাজ কী?", options: ["বাম পাশের অক্ষর মুছে ফেলা", "ডান পাশের অক্ষর মুছে ফেলা", "নতুন পৃষ্ঠা খোলা", "কম্পিউটার চালু করা"], ans: 0 },
                { q: "Caps Lock কী-এর কাজ কী?", options: ["বড় হাতের অক্ষর টাইপ করা", "ছোট হাতের অক্ষর টাইপ করা", "সংখ্যা মুছে ফেলা", "কম্পিউটার বন্ধ করা"], ans: 0 },
                { q: "কম্পিউটারের পর্দাকে কী বলে?", options: ["CPU", "Monitor", "Keyboard", "Mouse"], ans: 1 },
                { q: "CPU-এর সম্পূর্ণ নাম কী?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program User", "Control Power Unit"], ans: 0 },
                { q: "UPS-এর কাজ কী?", options: ["বিদ্যুৎ চলে গেলে সাময়িক বিদ্যুৎ সরবরাহ করা", "ছবি আঁকা", "গান বাজানো", "লেখা টাইপ করা"], ans: 0 },
                { q: "কোনটি Output Device?", options: ["Keyboard", "Mouse", "Monitor", "Scanner"], ans: 2 },
                { q: "স্ক্যানার কী কাজে লাগে?", options: ["কাগজের ছবি বা লেখা ডিজিটাল রূপে নিতে", "গান শুনতে", "টাইপ করতে", "বিদ্যুৎ দিতে"], ans: 0 },
                { q: "মাউসের সাধারণত কয়টি প্রধান বোতাম থাকে?", options: ["১টি", "২টি", "৫টি", "১০টি"], ans: 1 },
                { q: "মাউসের মাঝখানের চাকা কী নামে পরিচিত?", options: ["Scroll Wheel", "Power Button", "Enter Key", "Spacebar"], ans: 0 },
                { q: "কোনটি Storage Device?", options: ["Pen Drive", "Monitor", "Speaker", "Mouse"], ans: 0 },
                { q: "CD-এর সম্পূর্ণ নাম কী?", options: ["Compact Disc", "Computer Disk", "Common Data", "Control Device"], ans: 0 },
                { q: "Headphone কী কাজে লাগে?", options: ["গান বা শব্দ শুনতে", "লেখা ছাপাতে", "ছবি আঁকতে", "হিসাব করতে"], ans: 0 },
                { q: "কোনটি Input Device?", options: ["Printer", "Monitor", "Keyboard", "Speaker"], ans: 2 },
                { q: "কম্পিউটারের ভিতরের প্রধান প্রসেসিং যন্ত্র কোনটি?", options: ["CPU", "Mouse", "Speaker", "Printer"], ans: 0 },
                { q: "কোন যন্ত্র দিয়ে কাগজে ছবি ছাপানো যায়?", options: ["Scanner", "Printer", "Keyboard", "Mouse"], ans: 1 },
                { q: "কম্পিউটারের পাওয়ার বাটনের কাজ কী?", options: ["কম্পিউটার চালু বা বন্ধ করা", "গান চালানো", "লেখা মুছে ফেলা", "ছবি বড় করা"], ans: 0 },
                { q: "Windows কী?", options: ["Operating System", "Game", "Printer", "Keyboard"], ans: 0 },
                { q: "MS Paint কী কাজে লাগে?", options: ["ছবি আঁকতে", "গান শুনতে", "চিঠি পাঠাতে", "হিসাব করতে"], ans: 0 },
                { q: "কম্পিউটার চালু হওয়ার প্রক্রিয়াকে কী বলে?", options: ["Booting", "Printing", "Drawing", "Typing"], ans: 0 },
                { q: "কম্পিউটার বন্ধ করার সঠিক পদ্ধতি কী?", options: ["সরাসরি প্লাগ খুলে ফেলা", "Shut Down করা", "মনিটর ভেঙে ফেলা", "কিবোর্ড খুলে ফেলা"], ans: 1 },
                { q: "ফাইল সংরক্ষণ করতে কোন অপশন ব্যবহার করা হয়?", options: ["Save", "Delete", "Close", "Print"], ans: 0 },
                { q: "কোনো লেখা কপি করতে কোন Shortcut ব্যবহার করা হয়?", options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"], ans: 0 },
                { q: "কোনো কাজ Undo করতে কোন Shortcut ব্যবহার করা হয়?", options: ["Ctrl + Z", "Ctrl + P", "Ctrl + S", "Ctrl + B"], ans: 0 },
                { q: "কম্পিউটারের Desktop কী?", options: ["কম্পিউটার চালু হলে দেখা যায় এমন প্রধান পর্দা", "একটি প্রিন্টার", "একটি কিবোর্ড", "একটি মাউস"], ans: 0 },
                { q: "Folder কী কাজে লাগে?", options: ["ফাইল সাজিয়ে রাখতে", "গান শুনতে", "ছবি তুলতে", "কম্পিউটার বন্ধ করতে"], ans: 0 },
                { q: "কম্পিউটারে নতুন Folder তৈরি করতে কী ব্যবহার করা হয়?", options: ["New Folder", "Delete", "Print", "Close"], ans: 0 },
                { q: "Laptop কী?", options: ["বহনযোগ্য কম্পিউটার", "একটি প্রিন্টার", "একটি স্ক্যানার", "একটি স্পিকার"], ans: 0 },
                { q: "Smartphone কী ধরনের যন্ত্র?", options: ["স্মার্ট মোবাইল ফোন", "একটি কিবোর্ড", "একটি প্রিন্টার", "একটি মনিটর"], ans: 0 },
                { q: "কম্পিউটারের কোন অংশে তথ্য সংরক্ষণ করা হয়?", options: ["Storage", "Mouse", "Monitor", "Speaker"], ans: 0 }
            ]
        },
        "MODULE 2": {
            durationMinutes: 60,
            questions: [
                { q: "কম্পিউটারের মস্তিষ্ক কাকে বলা হয়?", options: ["Monitor", "Keyboard", "CPU", "Mouse"], ans: 2 },
                { q: "কম্পিউটারের সম্পূর্ণ নামের প্রচলিত সংক্ষিপ্ত রূপ CPU কী?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], ans: 0 },
                { q: "নিচের কোনটি আউটপুট ডিভাইস?", options: ["Mouse", "Scanner", "Keyboard", "Monitor"], ans: 3 },
                { q: "কম্পিউটারের অস্থায়ী মেমোরি কোনটি?", options: ["ROM", "RAM", "Hard Disk", "DVD"], ans: 1 },
                { q: "নিচের কোনটি স্থায়ী মেমোরি?", options: ["RAM", "Cache", "ROM", "Register"], ans: 2 },
                { q: "কম্পিউটারের মাধ্যমে কোন ধরনের কাজ করা যায়?", options: ["হিসাব করা", "তথ্য সংরক্ষণ", "ছবি আঁকা", "উপরের সবকটি"], ans: 3 },
                { q: "নিচের কোনটি স্টোরেজ ডিভাইস?", options: ["Pen Drive", "Mouse", "Monitor", "Keyboard"], ans: 0 },
                { q: "কম্পিউটার কোন ভাষায় সরাসরি কাজ করে?", options: ["বাংলা", "ইংরেজি", "বাইনারি", "হিন্দি"], ans: 2 },
                { q: "নিচের কোনটি Operating System?", options: ["MS Word", "Windows", "MS Excel", "PowerPoint"], ans: 1 },
                { q: "কম্পিউটারের পর্দায় ছোট ছোট ছবির মতো চিহ্নকে কী বলে?", options: ["Icon", "Folder", "File", "Window"], ans: 0 },
                { q: "কোনো ফাইল মুছে ফেলতে সাধারণত কোন কী ব্যবহার করা হয়?", options: ["Enter", "Shift", "Delete", "Caps Lock"], ans: 2 },
                { q: "Recycle Bin-এর কাজ কী?", options: ["গান চালানো", "মুছে ফেলা ফাইল সাময়িকভাবে রাখা", "ইন্টারনেট চালানো", "ছবি আঁকা"], ans: 1 },
                { q: "কম্পিউটার বন্ধ করার সঠিক পদ্ধতি কোনটি?", options: ["Restart", "Shutdown", "Refresh", "Rename"], ans: 1 },
                { q: "নতুন Folder তৈরি করার জন্য কোনটি ব্যবহার করা হয়?", options: ["New Folder", "Delete", "Copy", "Paste"], ans: 0 },
                { q: "MS Word মূলত কী কাজে ব্যবহৃত হয়?", options: ["ছবি তোলা", "লেখালেখি ও ডকুমেন্ট তৈরি", "গান শোনা", "ভিডিও দেখা"], ans: 1 },
                { q: "MS Excel মূলত কী কাজে ব্যবহৃত হয়?", options: ["গান তৈরি", "হিসাব-নিকাশ ও তথ্য বিশ্লেষণ", "ছবি দেখা", "ভিডিও সম্পাদনা"], ans: 1 },
                { q: "MS Excel ফাইলের আধুনিক Extension কোনটি?", options: [".docx", ".xlsx", ".pptx", ".txt"], ans: 1 },
                { q: "MS PowerPoint কী কাজে ব্যবহৃত হয়?", options: ["Presentation তৈরি", "হিসাব করা", "চিঠি লেখা", "ফাইল মুছে ফেলা"], ans: 0 },
                { q: "PowerPoint ফাইলের আধুনিক Extension কোনটি?", options: [".docx", ".xlsx", ".pptx", ".mp3"], ans: 2 },
                { q: "Internet কী?", options: ["একটি কম্পিউটার", "বিশ্বব্যাপী কম্পিউটার নেটওয়ার্ক", "একটি প্রিন্টার", "একটি সফটওয়্যার"], ans: 1 },
                { q: "নিচের কোনটি Search Engine?", options: ["Google", "Windows", "PowerPoint", "Linux"], ans: 0 },
                { q: "কম্পিউটারের প্রধান দুটি অংশ কী কী?", options: ["Hardware ও Software", "Mouse ও Keyboard", "RAM ও ROM", "Monitor ও Printer"], ans: 0 },
                { q: "কম্পিউটারের যেসব অংশ স্পর্শ করা যায়, সেগুলিকে কী বলে?", options: ["Software", "Hardware", "Program", "Data"], ans: 1 },
                { q: "কম্পিউটারের যেসব নির্দেশ বা প্রোগ্রাম দিয়ে কাজ করা হয়, সেগুলিকে কী বলে?", options: ["Hardware", "Software", "Monitor", "CPU"], ans: 1 },
                { q: "ALU-এর সম্পূর্ণ নাম কী?", options: ["Arithmetic Logic Unit", "Automatic Logic Unit", "Advanced Link Unit", "Arithmetic Local Unit"], ans: 0 },
                { q: "কম্পিউটারে গাণিতিক ও যৌক্তিক কাজ করে কোন অংশ?", options: ["CU", "ALU", "Monitor", "Keyboard"], ans: 1 },
                { q: "UPS-এর প্রধান কাজ কী?", options: ["ছবি প্রিন্ট করা", "বিদ্যুৎ চলে গেলে সাময়িক বিদ্যুৎ সরবরাহ করা", "ইন্টারনেট চালানো", "শব্দ রেকর্ড করা"], ans: 1 },
                { q: "নিচের কোনটি Optical Storage Device?", options: ["CD", "RAM", "Keyboard", "Mouse"], ans: 0 },
                { q: "নিচের কোনটি Pointing Device?", options: ["Printer", "Mouse", "Speaker", "Monitor"], ans: 1 },
                { q: "Scanner-এর কাজ কী?", options: ["কাগজের লেখা বা ছবি ডিজিটাল রূপে নেওয়া", "গান শোনানো", "হিসাব করা", "ভিডিও চালানো"], ans: 0 },
                { q: "GUI-এর সম্পূর্ণ নাম কী?", options: ["Graphical User Interface", "General User Internet", "Graphic Utility Information", "General Unit Interface"], ans: 0 },
                { q: "GUI-তে কাজ করার জন্য সাধারণত কোনটি ব্যবহার করা হয়?", options: ["Mouse", "Printer", "Speaker", "Microphone"], ans: 0 },
                { q: "কম্পিউটারে কোনো ফাইল এক স্থান থেকে অন্য স্থানে নেওয়ার জন্য কোন Command ব্যবহার করা হয়?", options: ["Copy", "Cut", "Print", "Save"], ans: 1 },
                { q: "Copy করা ফাইল বা লেখা বসানোর জন্য কোন Command ব্যবহার করা হয়?", options: ["Paste", "Delete", "Rename", "Close"], ans: 0 },
                { q: "Undo করার Shortcut Key কোনটি?", options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + U", "Ctrl + A"], ans: 1 },
                { q: "কোনো Window ছোট করে Taskbar-এ রাখাকে কী বলে?", options: ["Maximize", "Minimize", "Close", "Restore"], ans: 1 },
                { q: "কম্পিউটারের পর্দার নিচের দিকে থাকা Bar-কে কী বলে?", options: ["Menu Bar", "Title Bar", "Taskbar", "Status Bar"], ans: 2 },
                { q: "কম্পিউটারের Desktop-এ থাকা ছোট ছবির মতো চিহ্নগুলি কী নির্দেশ করে?", options: ["Icon", "Paragraph", "Formula", "Cell"], ans: 0 },
                { q: "MS Word-এ কোনো লেখাকে মাঝখানে সাজানোর Alignment কোনটি?", options: ["Left", "Right", "Center", "Justify"], ans: 2 },
                { q: "MS Word-এ বানান পরীক্ষা করার জন্য কোন Function Key ব্যবহৃত হয়?", options: ["F1", "F5", "F7", "F12"], ans: 2 },
                { q: "MS Word-এ পৃষ্ঠার চারপাশের ফাঁকা জায়গাকে কী বলে?", options: ["Margin", "Border", "Header", "Footer"], ans: 0 },
                { q: "MS Excel-এ Column সাধারণত কী দ্বারা চিহ্নিত হয়?", options: ["সংখ্যা", "ইংরেজি অক্ষর", "চিহ্ন", "রং"], ans: 1 },
                { q: "Excel-এ সর্বোচ্চ মান নির্ণয়ের জন্য কোন Function ব্যবহৃত হয়?", options: ["MIN()", "MAX()", "SUM()", "AVERAGE()"], ans: 1 },
                { q: "Excel-এ একটি Cell-এর ঠিকানা কোনটি?", options: ["AB", "12", "A1", "ABC"], ans: 2 },
                { q: "PowerPoint-এ Slide Show শুরু করার Shortcut Key কোনটি?", options: ["F2", "F5", "F7", "F12"], ans: 1 },
                { q: "PowerPoint-এ একটি Slide থেকে অন্য Slide-এ যাওয়ার সময় ব্যবহৃত বিশেষ প্রভাবকে কী বলে?", options: ["Animation", "Transition", "Formatting", "Alignment"], ans: 1 },
                { q: "নিচের কোনটি Video Conferencing-এর উদাহরণ?", options: ["Google Meet", "MS Paint", "Notepad", "Calculator"], ans: 0 },
                { q: "ইন্টারনেটে কোনো ফাইল নিজের ডিভাইসে নেওয়াকে কী বলে?", options: ["Upload", "Download", "Delete", "Search"], ans: 1 },
                { q: "নিজের ডিভাইস থেকে ইন্টারনেটে কোনো ফাইল পাঠানোকে কী বলে?", options: ["Download", "Upload", "Browse", "Refresh"], ans: 1 },
                { q: "কম্পিউটারকে ভাইরাস থেকে রক্ষা করতে কোন Software ব্যবহার করা হয়?", options: ["Antivirus", "MS Word", "PowerPoint", "Calculator"], ans: 0 }
            ]
        },
        "MODULE 3": {
            durationMinutes: 60,
            questions: [
                { q: "CPU-এর কোন অংশ গাণিতিক হিসাব ও যৌক্তিক তুলনা সম্পন্ন করে?", options: ["Control Unit", "ALU", "Register Unit", "Cache Unit"], ans: 1 },

                { q: "নিচের কোনটি Volatile Memory-এর উদাহরণ?", options: ["ROM", "SSD", "RAM", "DVD"], ans: 2 },

                { q: "প্রচলিত কম্পিউটার পরিমাপে 1 KB সমান কত Byte?", options: ["1000", "1024", "2048", "4096"], ans: 1 },

                { q: "কোন Number System-এ কেবল ০ এবং ১ ব্যবহৃত হয়?", options: ["Decimal", "Octal", "Hexadecimal", "Binary"], ans: 3 },

                { q: "কম্পিউটারে তথ্যের ক্ষুদ্রতম একক কোনটি?", options: ["Byte", "Bit", "Nibble", "Word"], ans: 1 },

                { q: "চার বিটের সমষ্টিকে কী বলা হয়?", options: ["Byte", "Nibble", "Word", "Kilobyte"], ans: 1 },

                { q: "নিচের কোনটি Secondary Storage Device?", options: ["Register", "Cache", "Hard Disk", "RAM"], ans: 2 },

                { q: "নিচের কোনটি System Software-এর অন্তর্ভুক্ত?", options: ["Spreadsheet", "Operating System", "Presentation Software", "Word Processor"], ans: 1 },

                { q: "কম্পিউটারের কাজের সঠিক চক্র কোনটি?", options: ["Output–Input–Process", "Input–Process–Output", "Process–Output–Input", "Input–Output–Process"], ans: 1 },

                { q: "Scanner কোন ধরনের Device?", options: ["Output", "Input", "Processing", "Storage"], ans: 1 },

                { q: "Operating System-এর প্রধান কাজ কোনটি?", options: ["ছবি সম্পাদনা", "Hardware ও Software পরিচালনা", "ইন্টারনেট চালানো", "নথি মুদ্রণ"], ans: 1 },

                { q: "একই সময়ে একাধিক Program চালানোর ক্ষমতাকে কী বলে?", options: ["Formatting", "Multitasking", "Debugging", "Booting"], ans: 1 },

                { q: "কম্পিউটার চালু হওয়ার পর Operating System Memory-তে Load হওয়ার প্রক্রিয়াকে কী বলে?", options: ["Scanning", "Booting", "Compiling", "Browsing"], ans: 1 },

                { q: "কম্পিউটার বন্ধ না করে পুনরায় চালু করাকে কী বলা হয়?", options: ["Cold Boot", "Warm Boot", "Formatting", "Hibernation"], ans: 1 },

                { q: "নিচের কোনটি Open Source Operating System?", options: ["Windows 11", "macOS", "Ubuntu", "iOS"], ans: 0 },

                { q: "ফাইলের নামের শেষে থাকা .txt বা .jpg অংশটি কী নির্দেশ করে?", options: ["ফাইলের আকার", "ফাইলের ধরন", "ফাইলের মালিক", "তৈরির সময়"], ans: 1 },

                { q: "একটি Folder-এর ভিতরে আরেকটি Folder থাকলে তাকে কী বলা হয়?", options: ["Root File", "Subfolder", "Recycle File", "System Disk"], ans: 1 },

                { q: "Windows-এ মুছে ফেলা ফাইল সাময়িকভাবে কোথায় জমা হয়?", options: ["Taskbar", "Recycle Bin", "Control Panel", "Clipboard"], ans: 1 },

                { q: "একাধিক ব্যবহারকারীকে পৃথকভাবে কাজের পরিবেশ দেওয়ার সুবিধাকে কী বলে?", options: ["Multi-user", "Single-task", "Single-boot", "Read-only"], ans: 0 },

                { q: "নিচের কোনটি Command Line Interface-এর উদাহরণ?", options: ["Windows Desktop", "Command Prompt", "Photo Viewer", "File Icon"], ans: 1 },

                { q: "একটি Disk-কে একাধিক ভাগে বিভক্ত করার প্রক্রিয়াকে কী বলে?", options: ["Partitioning", "Rendering", "Bootstrapping", "Indexing"], ans: 0 },

                { q: "Internet ও World Wide Web-এর মধ্যে সঠিক পার্থক্য কোনটি?", options: ["দুটিই সম্পূর্ণ একই", "Internet হলো Network Infrastructure এবং Web হলো তার একটি Service", "Web হলো Hardware", "Internet শুধু Email-এর জন্য"], ans: 1 },

                { q: "URL-এর পূর্ণরূপ কী?", options: ["Uniform Resource Locator", "Universal Record Link", "Unified Routing Language", "Uniform Reference Line"], ans: 0 },

                { q: "HTTPS-এ S দ্বারা কী বোঝায়?", options: ["System", "Secure", "Server", "Search"], ans: 1 },

                { q: "Wi-Fi সাধারণত কোন ধরনের Communication Technology?", options: ["তারযুক্ত Optical", "Wireless Network", "শুধু Satellite", "শুধু USB"], ans: 1 },

                { q: "Data Download Speed সাধারণত কোন এককে প্রকাশ করা হয়?", options: ["Mbps", "DPI", "GHz", "Pixel"], ans: 0 },

                { q: "নিচের কোনটি শক্তিশালী Password-এর উদাহরণ?", options: ["password123", "12345678", "R!ver9#Lamp2", "qwerty"], ans: 2 },

                { q: "HTML-এর প্রধান কাজ কী?", options: ["Web Page-এর Structure তৈরি", "Database Encrypt", "Computer Boot", "ছবি Scan"], ans: 0 },

                { q: "একটি HTML Document-এর সর্বোচ্চ স্তরের মূল Tag কোনটি?", options: ["<body>", "<html>", "<head>", "<title>"], ans: 1 },

                { q: "Web Page-এর দৃশ্যমান মূল Content সাধারণত কোন Tag-এর মধ্যে থাকে?", options: ["<head>", "<meta>", "<body>", "<title>"], ans: 2 },

                { q: "HTML-এ নতুন Paragraph তৈরি করতে কোন Tag ব্যবহৃত হয়?", options: ["<br>", "<p>", "<hr>", "<li>"], ans: 1 },

                { q: "HTML-এ ছবির File Location নির্ধারণে কোন Attribute ব্যবহৃত হয়?", options: ["alt", "src", "href", "target"], ans: 1 },

                { q: "HTML Table-এ একটি Row তৈরি করতে কোন Tag ব্যবহৃত হয়?", options: ["<td>", "<th>", "<tr>", "<tabledata>"], ans: 2 },

                { q: "CSS-এর পূর্ণরূপ কী?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Sheet System", "Colorful Styling Syntax"], ans: 1 },

                { q: "CSS-এ ID Selector চিহ্নিত করতে কোন চিহ্ন ব্যবহৃত হয়?", options: [".", "#", "*", "&"], ans: 1 },

                { q: "কোনো Element-এর লেখার রং পরিবর্তন করতে কোন CSS Property ব্যবহৃত হয়?", options: ["font-style", "text-align", "color", "background-image"], ans: 2 },

                { q: "কোনো Element-এর ভিতরের ফাঁকা জায়গা নির্ধারণ করতে কোন CSS Property ব্যবহৃত হয়?", options: ["margin", "padding", "border", "outline"], ans: 1 },

                { q: "HTML-এ সবচেয়ে বড় Heading Tag কোনটি?", options: ["<h6>", "<head>", "<h1>", "<header>"], ans: 2 },

                { q: "External CSS File HTML-এর সঙ্গে যুক্ত করতে কোন Tag ব্যবহৃত হয়?", options: ["<style>", "<script>", "<link>", "<css>"], ans: 2 },

                { q: "Adobe PageMaker মূলত কোন ধরনের Software?", options: ["Desktop Publishing", "Spreadsheet", "Database Management", "Audio Editing"], ans: 0 },

                { q: "PageMaker-এ নতুন Publication তৈরি করার সময় কোন বিষয়টি প্রথমে নির্ধারণ করা গুরুত্বপূর্ণ?", options: ["Page Size ও Orientation", "Speaker Volume", "Internet Password", "CPU Speed"], ans: 0 },

                { q: "PageMaker-এ Text Tool-এর প্রধান কাজ কী?", options: ["Text লেখা ও নির্বাচন", "ছবি Scan", "রং মাপা", "Page Delete"], ans: 0 },

                { q: "PageMaker-এ Master Page ব্যবহারের প্রধান সুবিধা কী?", options: ["একাধিক Page-এ একই ধরনের উপাদান রাখা", "File Virus মুক্ত করা", "ছবির Resolution বাড়ানো", "Internet Connection তৈরি"], ans: 0 },

                { q: "PageMaker-এ Leading বলতে কী বোঝায়?", options: ["দুই লাইনের লেখার Baseline-এর মধ্যবর্তী দূরত্ব", "দুই অক্ষরের মধ্যবর্তী দূরত্ব", "Page-এর বাইরের ফাঁকা স্থান", "ছবির প্রস্থ"], ans: 0 },

                { q: "PageMaker-এ Place Command সাধারণত কী কাজে ব্যবহৃত হয়?", options: ["বাহ্যিক Text বা Graphic File Publication-এ আনা", "নতুন Font তৈরি", "File Delete", "Printer Install"], ans: 0 },

                { q: "MS Word মূলত কী কাজে ব্যবহৃত হয়?", options: ["ছবি তোলা", "লেখালেখি ও ডকুমেন্ট তৈরি", "গান শোনা", "ভিডিও দেখা"], ans: 1 },

                { q: "MS Word 2010 ফাইলের আধুনিক Default Extension কোনটি?", options: [".xlsx", ".pptx", ".docx", ".jpg"], ans: 2 },

                { q: "MS Excel-এ Row এবং Column-এর ছেদস্থলকে কী বলে?", options: ["Table", "Cell", "Sheet", "Box"], ans: 1 },

                { q: "Excel-এ Formula সাধারণত কোন চিহ্ন দিয়ে শুরু হয়?", options: ["+", "#", "=", "@"], ans: 2 },

                { q: "MS Excel ফাইলের আধুনিক Extension কোনটি?", options: [".docx", ".xlsx", ".pptx", ".txt"], ans: 1 }


            ]
        }
    }
};