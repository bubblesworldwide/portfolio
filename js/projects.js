// ===================== YOUR CONTENT =====================
// This file only holds data. To change a project, edit it here; main.js turns it into cards.
// image: put a photo in assets/images/projects/ and write its path, e.g. 'assets/images/projects/aquaguard.jpg'
// video: put a short MP4 in assets/videos/ and write its path, e.g. 'assets/videos/aquaguard.mp4'
// Leave image/video as null and the card shows a soap-bubble cover instead.

const featuredProjects = [ // the 3 big cards
  { // project 1
    title: 'AquaGuard / WaterGrid', // title
    year: '2026 · 2nd place, TUT AI Week', // context
    tags: ['ESP32', 'C++', 'MQTT', 'Chart.js', 'Wokwi'], // pills
    summary: 'Water leak detection that compares flow in and flow out, measures tank level, and streams everything to a live browser dashboard.', // pitch
    points: [ // highlights
      'Mass-balance leak detection with YF-S201 flow sensors and an HC-SR04 ultrasonic tank-level sensor', // point 1
      'Master + sensor-node ESP32 design over Serial2 with non-blocking millis() timing', // point 2
      'MQTT telemetry to a WebSocket dashboard with live Chart.js graphs; simulated first in Wokwi', // point 3
    ], // end of points
    links: [{ label: 'Code', url: 'https://github.com/bubblesworldwide/aquaguard' }], // repo
    image: null, // add a photo of the board
    video: null, // or a clip of the dashboard updating live
  }, // end of project 1
  { // project 2
    title: 'TUT Vision', // title
    year: '2026 · Made On Chain', // context
    tags: ['Angular', 'Node/Express', 'PostgreSQL', 'Entra SSO'], // pills
    summary: 'A staff availability platform for TUT: staff publish their live status and consultation times, and students follow the staff they need.', // pitch
    points: [ // highlights
      '12-table PostgreSQL schema and 18 Express API endpoints with guard middleware', // point 1
      'Microsoft Entra ID single sign-on with MSAL and JWT verification', // point 2
      'Angular standalone components; SAML support in progress for TUT ICT', // point 3
    ], // end of points
    links: [{ label: 'Code', url: 'https://github.com/bubblesworldwide/tut-vision' }], // repo
    image: null, // add a screenshot
    video: null, // or a screen recording
  }, // end of project 2
  { // project 3
    title: 'FreeVoices', // title
    year: '2026 · Made On Chain', // context
    tags: ['Ionic', 'Angular', 'Capacitor', 'Node.js', 'MySQL'], // pills
    summary: 'A mobile invoicing app for small businesses, from quotes to invoices to overdue reminders.', // pitch
    points: [ // highlights
      '92 unit tests and a hardened backend with express-validator', // point 1
      'Scheduled jobs that mark overdue invoices and create recurring ones automatically', // point 2
      'Full UI redesign with dark mode, local notifications and camera logo upload', // point 3
    ], // end of points
    links: [], // private company repo, so no link
    image: null, // add screenshots
    video: null, // or a screen recording
  }, // end of project 3
]; // end of featured projects

const moreProjects = [ // the smaller cards
  { title: 'Recycling Plant Conveyor (PLC)', tags: ['Siemens S7-1200', 'TIA Portal', 'Ladder logic'], summary: 'Group project: a sorting conveyor controlled by a PLC, with relay-driven motor control and an emergency stop.', link: null }, // PLC project
  { title: 'Sonar Sensor Practical', tags: ['ESP32', 'HC-SR04', 'Python'], summary: 'Measured distance with an ultrasonic sensor on an ESP32, then analysed the readings in Python.', link: null }, // sonar
  { title: 'Priority Timetable', tags: ['HTML', 'CSS', 'JavaScript'], summary: 'An offline, private productivity planner with drag-and-drop priorities, a calendar and JSON backup.', link: 'https://github.com/bubblesworldwide/Priority-Timetable' }, // planner
  { title: 'To-Do App (PWA + Android)', tags: ['Angular', 'Capacitor', 'Android'], summary: 'Cross-platform task app with push notifications, drag-and-drop, stats charts and folder sync.', link: null }, // todo app
  { title: 'DPM Holdings Website', tags: ['HTML', 'CSS', 'Client work'], summary: 'A responsive corporate website for a South African construction company.', link: null }, // client site
  { title: 'Student Management System', tags: ['C++ Builder'], summary: 'Desktop records system with search, sort, edit, averages and CSV import/export.', link: null }, // C++ app
  { title: 'Smart Home Monitoring', tags: ['Arduino', 'TMP36', 'PIR'], summary: 'Temperature and motion monitoring with sensor data captured in C/C++.', link: null }, // arduino
  { title: '8051 Keypad + LCD', tags: ['Assembly', '8051'], summary: 'Keypad input with multi-click logic shown on an LCD, written in Assembly.', link: null }, // 8051
]; // end of more projects

const skillGroups = [ // skill cards
  { name: 'Languages', items: ['C++', 'C', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C#', 'Java', 'Assembly', 'HTML/CSS'] }, // languages
  { name: 'Web and mobile', items: ['Angular', 'Ionic', 'Capacitor', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MySQL', 'REST APIs', 'Microsoft Entra SSO'] }, // web
  { name: 'Embedded and IoT', items: ['ESP32', 'Arduino', '8051', 'MQTT', 'UART', 'LCDs', 'Sensors', 'Wokwi', 'Soldering'] }, // embedded
  { name: 'PLCs and automation', items: ['Siemens S7-1200 PLC', 'TIA Portal', 'Ladder logic', 'IL', 'SFC', 'Timers and counters', 'Relay control'] }, // PLC
  { name: 'Tools and cloud', items: ['Git', 'GitHub', 'Netlify', 'Render', 'Neon', 'Android Studio', 'VS Code', '3D printing'] }, // tools
]; // end of skills

const animeList = [ // your anime tier list (swap the takes for your own words!)
  { name: 'Attack on Titan', take: 'The ending lives in my head rent-free.' }, // 1
  { name: 'Classroom of the Elite', take: 'A masterclass in staying three steps ahead.' }, // 2
  { name: 'Death Note', take: 'Two geniuses, one notebook. Peak cat and mouse.' }, // 3
  { name: 'Jujutsu Kaisen', take: 'Every fight scene is a domain expansion of hype.' }, // 4
  { name: 'Demon Slayer', take: 'The animation alone deserves an award.' }, // 5
]; // end of anime

const certificates = [ // certificates and awards (award: true gets a gold highlight)
  { name: '2nd place, TUT AI Week', from: 'AquaGuard / WaterGrid', year: 'Jul 2026', award: true }, // newest award
  { name: 'Top 3, Tshwane Varsity Hackathon', from: 'Hackathon award', year: '2024', award: true }, // award 1
  { name: 'Top Junior Leadership Programme', from: 'Top Technology', year: '2023', award: true }, // award 2
  { name: 'Certificate in Full-Stack Development', from: 'FNB App Academy', year: '2025' }, // cert 1
  { name: 'Cloud Foundations', from: 'AWS Academy (Amazon Academy Graduate)', year: '2024' }, // cert 2
  { name: 'Introduction to Cybersecurity', from: 'Cisco Networking Academy', year: '2024' }, // cert 3
  { name: 'Introduction to Networks', from: 'Cisco Networking Academy', year: '2024' }, // cert 4
  { name: 'Data Link Layer Network Technology', from: 'Huawei Academy micro-certification', year: '2025' }, // cert 5
  { name: 'Cloud Computing', from: 'Huawei Academy micro-certificate', year: '2025' }, // cert 6
]; // end of certificates

const stackStrip = ['ESP32', 'C++', 'Python', 'Angular', 'PostgreSQL', 'FastAPI', 'Node.js', 'MQTT', 'Siemens S7-1200', 'Ionic', 'TypeScript']; // words in the sliding band