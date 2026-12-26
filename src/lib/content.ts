// Single source of school content. Edit text, dates and image paths here.
export const school = {
  name: 'Oak Lyceum International School',
  tagline: 'Think. Learn. Lead.',
  statement: 'Nurturing Clarity. Inspiring Confidence.',
  motto: 'RADICATI IN VIRTUE',
  meaning: 'Rooted in virtue, we grow in knowledge.',
  society: 'Oak Valley Educational Society',
  location: 'Velimela, Telangana, India',
  address: 'Sy. No. 518, Pipe Line Road, Velimela, Ramchandrapuram, Sangareddy, Telangana – 502300',
  phones: ['9000 45 0808', '9000 46 0808'],
  email: 'admin@oaklyceum.org',
  website: 'https://oaklyceum.org/',
  disclosurePdf: 'https://oaklyceum.org/wp-content/uploads/2026/09/Mandatory-Disclosure-Details-_-SARAS-7.0-NEW-1.pdf',
};
// Add official profile URLs here; the footer shows them automatically.
export const socialLinks: { label: string; url: string }[] = [];
export const tel = (p: string) => `tel:+91${p.replace(/\s/g, '')}`;
export const img = (n: string) => `/images/${n}.svg`;

export const nav = [
  { to: '/', label: 'Home', image: 'campus' },
  { to: '/about', label: 'About', image: 'library' },
  { to: '/academics', label: 'Academics', image: 'classroom' },
  { to: '/our-school', label: 'Our School', image: 'auditorium' },
  { to: '/admissions', label: 'Admissions', image: 'sprouts' },
  { to: '/gallery', label: 'Campus Life', image: 'sports' },
  { to: '/calendar', label: "What's On", image: 'event' },
  { to: '/contact', label: 'Contact', image: 'bus' },
];
export const moreNav = [
  { to: '/food', label: 'Food & Dining' }, { to: '/transport', label: 'Transport' },
  { to: '/careers', label: 'Careers' }, { to: '/mandatory-disclosures', label: 'Mandatory Disclosures' },
];

export const principles = [
  { t: 'Clear minds', d: 'Simple explanations, strong academic foundations and purposeful practice.' },
  { t: 'Kind hearts', d: 'Values, ethics and emotional security in every part of the school day.' },
  { t: 'Confident learners', d: 'Individual attention that encourages independent thinking, creativity and curiosity.' },
];
export const approach = ['Clarity-first teaching','Strong academic foundations','Simple explanations','Purposeful practice','Individual attention','Emotional security','Parent partnerships','Values and ethics','Independent thinking','Creativity and curiosity'];

export const stages = [
  { id: 'early', name: 'Early Years', range: 'From age 3', image: 'sprouts', line: 'Play comes first.',
    focus: ['Play-based learning','Early literacy','Numeracy','Communication','Motor skills','Art','Music','Emotional development','Independence','Curiosity'] },
  { id: 'primary', name: 'Primary School', range: 'Grades 1–5 · Age 6+', image: 'classroom', line: 'One integrated foundation.',
    focus: ['English','Mathematics','Science','Reading and writing','Concept-based projects','Reasoning','Questioning','Values','Discipline','Collaboration'] },
  { id: 'middle', name: 'Middle School', range: 'Grades 6–8', image: 'lab', line: 'CBSE and Cambridge pathways begin.',
    focus: ['Application and inquiry','Problem-solving','Research and projects','Critical thinking','Leadership and life skills'] },
  { id: 'secondary', name: 'Secondary School', range: 'Grades 9–10', image: 'library', line: 'Depth, independence and readiness.',
    focus: ['Core subject mastery','Board preparation (CBSE)','Higher-order thinking','Independent learning','Global perspectives'] },
];
export const pathways = {
  CBSE: {
    intro: 'A structured pathway with clear progression towards board examinations.',
    middle: ['Core subjects','Structured progression','Application-based learning','Problem-solving','Regular assessments'],
    secondary: ['Board examination preparation','Core subject mastery','Higher-order thinking','Regular assessments','Independent study','Competitive examination foundations'],
  },
  Cambridge: {
    intro: 'An international pathway led by inquiry, research and global perspectives.',
    middle: ['Inquiry-based learning','Research','Projects','Critical thinking','Global perspectives','Digital literacy','Leadership','Life skills'],
    secondary: ['International learning pathway','Critical thinking','Research','Independent learning','Global perspectives'],
  },
};

export const facilities = [
  { t: 'Classrooms', i: 'classroom' }, { t: 'Science laboratories', i: 'lab' }, { t: 'Computer laboratories', i: 'computer' },
  { t: 'Library', i: 'library' }, { t: 'Music room', i: 'music' }, { t: 'Art room', i: 'art' },
  { t: 'Auditorium', i: 'auditorium' }, { t: 'Oak Sprouts Corner', i: 'sprouts' }, { t: 'Sports facilities', i: 'sports' },
];
export const sproutsUses = ['Role play','Storytelling','Drama','Creative expression'];
export const houses = [
  { name: 'ASTRA', motto: 'Reach for the Stars.', identity: 'Dreamers, toppers and innovators.' },
  { name: 'IGNIS', motto: 'Fire of Leadership.', identity: 'Leadership and energetic participation.' },
  { name: 'TERRA', motto: 'Rooted in Strength.', identity: 'Kindness, teamwork and stability.' },
  { name: 'AURA', motto: 'Breeze of Creativity.', identity: 'Imagination, art and collaboration.' },
];
export const sports = [
  { t: 'Swimming', i: 'swim' }, { t: 'Chess', i: 'chess' }, { t: 'Skating', i: 'sports' }, { t: 'Football', i: 'sports' },
  { t: 'Yoga', i: 'yoga' }, { t: 'Taekwondo', i: 'yoga' }, { t: 'Cricket', i: 'sports' }, { t: 'Athletics', i: 'sports' },
];
export const activities = ['Performing Arts','Science Club','Financial Literacy','Values and Life Skills Sessions'];
export const sel = [
  { t: 'Self Awareness', d: 'Understanding emotions, strengths and identity.' },
  { t: 'Social Awareness', d: 'Empathy and respect for others.' },
  { t: 'Self Management', d: 'Focus, resilience and emotional regulation.' },
  { t: 'Relationship Skills', d: 'Communication, kindness and teamwork.' },
  { t: 'Responsible Decision Making', d: 'Safe, fair and thoughtful decisions.' },
];
export const food = [
  { t: 'Freshly prepared', d: 'Vegetarian meals prepared fresh in the on-campus kitchen.' },
  { t: 'Balanced menus', d: 'Child-friendly menus with grains, vegetables and protein.' },
  { t: 'Planned weekly', d: 'Menus are planned week by week.' },
  { t: 'Clean and safe', d: 'Regular kitchen inspections, clean utensils and safe food handling.' },
  { t: 'Supervised dining', d: 'Children eat under supervision.' },
];
export const transport = ['GPS-enabled buses','Cameras installed in buses','Fixed seating arrangements','Seat belts','Trained professional drivers','Female attendants','First-aid kits','Fire extinguishers','Automatic doors','Fixed routes and schedules','Regular vehicle inspections'];
export const stats = [
  { v: 28, suffix: '', label: 'Average class strength' },
  { v: 4, suffix: '+', label: 'Acres of green campus' },
  { v: 100, suffix: '%', label: 'Focus on holistic development' },
  { v: 100, suffix: '%', label: 'Hygienic and balanced meals' },
];
export const statsNote = 'Figures as published by the school. They are not independently audited.';
export const admissionSteps = [
  { t: 'Submit an enquiry', d: 'Tell us about your child using the enquiry form.' },
  { t: 'Schedule a campus visit', d: 'See the classrooms and meet the school.' },
  { t: 'Child interaction meet', d: 'A short, age-appropriate interaction.' },
  { t: 'Document submission', d: 'Share the required documents.' },
  { t: 'Confirmation and welcome', d: 'Typically 7 working days after documents are submitted.' },
];
export const documents = ['Completed application form','Birth certificate — original and photocopy','Student Aadhaar card — original and photocopy','Latest report card','Transfer certificate','Two recent colour photographs of the student','One photograph each of both parents'];
export const grades = ['Nursery','Pre-primary (after Nursery)','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'];
export const culture = ['Collaborative working environment','Supportive leadership','Continuous learning','Training and workshops','Mentoring','Values-driven education','Professional development','Open communication'];
export const institutions = ['Oak Valley International School, Kapra','St. Anthony’s Grammar High School (SAGHS)','Oak Lyceum International School, Velimela'];

// PLACEHOLDER CALENDAR: replace "Date to be announced" once the school issues the current calendar.
export const calendar = {
  year: 'Current academic year',
  terms: [
    { name: 'Term 1', events: ['Term opens','Parent orientation','Term 1 assessments','Parent–teacher meeting'] },
    { name: 'Term 2', events: ['Term opens','Sports day','Science exhibition','Term 2 assessments'] },
    { name: 'Term 3', events: ['Term opens','Annual day','Final assessments','Term closes'] },
  ],
  upcoming: [
    { title: 'Campus visit', date: 'By appointment', detail: 'Families can request a visit at any time through the contact page.' },
    { title: 'Parent orientation', date: 'Date to be announced', detail: 'Introduction to the school day, curriculum and parent partnership.' },
    { title: 'Annual day', date: 'Date to be announced', detail: 'Student performances and celebrations.' },
  ],
  holidays: ['Festival holidays','National holidays','Term breaks','Summer vacation'],
};
export const galleryCategories = ['Campus','Academics','Sports','Cultural events','Performing arts','Science activities','Classroom activities','School events'] as const;
export const gallery: { src: string; cat: (typeof galleryCategories)[number]; title: string; tall?: boolean }[] = [
  ['campus','Campus','Campus architecture'],['auditorium','Campus','Auditorium',1],['library','Academics','Library'],['computer','Academics','Computer laboratory'],
  ['sports','Sports','Athletics track',1],['swim','Sports','Swimming'],['chess','Sports','Chess'],['event','Cultural events','Celebrations',1],['yoga','Cultural events','Yoga'],
  ['performing','Performing arts','On stage'],['music','Performing arts','Music room',1],['lab','Science activities','Science laboratory'],['science','Science activities','Science Club'],
  ['classroom','Classroom activities','Classroom',1],['art','Classroom activities','Art room'],['sprouts','School events','Oak Sprouts Corner'],['bus','School events','School transport'],['food','Campus','Dining'],
].map(([n, cat, title, tall]) => ({ src: img(n as string), cat: cat as (typeof galleryCategories)[number], title: title as string, tall: !!tall }));
