import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Demo Accounts ───────────────────────────────────────
  const studentPassword = await bcrypt.hash('student123', 10);
  const adminPassword = await bcrypt.hash('admin123', 10);

  const student = await prisma.user.upsert({
    where: { email: 'student@collegecompass.com' },
    update: {},
    create: {
      name: 'Rahul Sharma',
      email: 'student@collegecompass.com',
      password: studentPassword,
      role: Role.STUDENT,
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@collegecompass.com' },
    update: {},
    create: {
      name: 'Admin CollegeCompass',
      email: 'admin@collegecompass.com',
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  console.log('✅ Demo accounts created');

  // ─── Colleges ─────────────────────────────────────────────
  const collegesData = [
    {
      name: 'IIT Madras',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop',
      description: 'Indian Institute of Technology Madras is a public technical and research university located in Chennai, Tamil Nadu. Consistently ranked as the top engineering institution in India by NIRF.',
      state: 'Tamil Nadu',
      city: 'Chennai',
      fees: 225000,
      rating: 4.9,
      nirfRanking: 1,
      naacGrade: 'A++',
      averagePackage: 22.5,
      highestPackage: 1.2,
      placementPercentage: 98,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports Complex', 'Medical Center', 'WiFi Campus', 'Research Centers'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 225000 },
        { courseName: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 225000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 180000 },
        { courseName: 'PhD', duration: '3-5 Years', fees: 120000 },
      ],
    },
    {
      name: 'IIT Delhi',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop',
      description: 'Indian Institute of Technology Delhi is one of the oldest and most prestigious engineering institutions in India. Located in the heart of New Delhi, it consistently ranks among the top 2 engineering institutes in the country.',
      state: 'Delhi',
      city: 'New Delhi',
      fees: 220000,
      rating: 4.85,
      nirfRanking: 2,
      naacGrade: 'A++',
      averagePackage: 24.0,
      highestPackage: 2.8,
      placementPercentage: 97,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Incubation Center'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 220000 },
        { courseName: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 220000 },
        { courseName: 'MBA', duration: '2 Years', fees: 250000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 175000 },
      ],
    },
    {
      name: 'IIT Bombay',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop',
      description: 'Indian Institute of Technology Bombay is a premier engineering institution located in Mumbai. Known for its excellence in education, research, and industry connections with top tech companies.',
      state: 'Maharashtra',
      city: 'Mumbai',
      fees: 230000,
      rating: 4.88,
      nirfRanking: 3,
      naacGrade: 'A++',
      averagePackage: 21.8,
      highestPackage: 1.5,
      placementPercentage: 98,
      facilities: ['Hostel', 'Library', 'Research Labs', 'Sports Complex', 'Health Center', 'WiFi', 'Student Clubs'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 230000 },
        { courseName: 'B.Tech Chemical Engineering', duration: '4 Years', fees: 230000 },
        { courseName: 'Design B.Des', duration: '4 Years', fees: 230000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 185000 },
      ],
    },
    {
      name: 'IIT Kanpur',
      image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&auto=format&fit=crop',
      description: 'IIT Kanpur is an autonomous public technical and research university in Kanpur, UP. It is renowned for pioneering computer science education in India and strong aerospace engineering programs.',
      state: 'Uttar Pradesh',
      city: 'Kanpur',
      fees: 215000,
      rating: 4.82,
      nirfRanking: 4,
      naacGrade: 'A++',
      averagePackage: 20.5,
      highestPackage: 1.1,
      placementPercentage: 96,
      facilities: ['Hostel', 'Library', 'Labs', 'Airport Proximity', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 215000 },
        { courseName: 'B.Tech Aerospace Engineering', duration: '4 Years', fees: 215000 },
        { courseName: 'B.S. Economics', duration: '4 Years', fees: 215000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 170000 },
      ],
    },
    {
      name: 'IIT Kharagpur',
      image: 'https://images.unsplash.com/photo-1492538368677-f6e0d46e70b3?w=800&auto=format&fit=crop',
      description: 'The oldest IIT in India, IIT Kharagpur is a sprawling residential institution spread over 2100 acres. Known for its diverse academic programs and strong alumni network in both industry and academia.',
      state: 'West Bengal',
      city: 'Kharagpur',
      fees: 210000,
      rating: 4.80,
      nirfRanking: 5,
      naacGrade: 'A++',
      averagePackage: 19.8,
      highestPackage: 1.05,
      placementPercentage: 95,
      facilities: ['Hostel', 'Library', 'Labs', 'Airport', 'Hospital', 'Shopping Mall', 'Sports', 'WiFi'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 210000 },
        { courseName: 'B.Tech Mining Engineering', duration: '4 Years', fees: 210000 },
        { courseName: 'Architecture', duration: '5 Years', fees: 210000 },
        { courseName: 'Law (Integrated)', duration: '5 Years', fees: 210000 },
      ],
    },
    {
      name: 'BITS Pilani',
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop',
      description: 'Birla Institute of Technology and Science, Pilani is a leading private university known for its unique dual-degree programs and industry-academia integration through the Practice School program.',
      state: 'Rajasthan',
      city: 'Pilani',
      fees: 580000,
      rating: 4.75,
      nirfRanking: 25,
      naacGrade: 'A',
      averagePackage: 20.9,
      highestPackage: 1.25,
      placementPercentage: 96,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Auditorium'],
      courses: [
        { courseName: 'B.E. Computer Science', duration: '4 Years', fees: 580000 },
        { courseName: 'B.E. Electronics', duration: '4 Years', fees: 580000 },
        { courseName: 'M.Sc. Physics', duration: '2 Years', fees: 320000 },
        { courseName: 'MBA', duration: '2 Years', fees: 450000 },
      ],
    },
    {
      name: 'NIT Trichy',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop',
      description: 'National Institute of Technology, Tiruchirappalli is consistently the highest-ranked NIT in India. Known for its exceptional placement record and strong alumni network across top companies globally.',
      state: 'Tamil Nadu',
      city: 'Tiruchirappalli',
      fees: 145000,
      rating: 4.7,
      nirfRanking: 9,
      naacGrade: 'A++',
      averagePackage: 15.2,
      highestPackage: 0.68,
      placementPercentage: 95,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Bank'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 145000 },
        { courseName: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 145000 },
        { courseName: 'B.Tech Civil Engineering', duration: '4 Years', fees: 145000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 120000 },
      ],
    },
    {
      name: 'NIT Surathkal',
      image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&auto=format&fit=crop',
      description: 'National Institute of Technology Karnataka, Surathkal is a premier technical institute on the scenic Mangalore coast. Known for strong engineering programs and excellent industry exposure.',
      state: 'Karnataka',
      city: 'Mangalore',
      fees: 140000,
      rating: 4.6,
      nirfRanking: 13,
      naacGrade: 'A+',
      averagePackage: 13.5,
      highestPackage: 0.56,
      placementPercentage: 92,
      facilities: ['Hostel', 'Library', 'Labs', 'Beach Campus', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 140000 },
        { courseName: 'B.Tech Information Technology', duration: '4 Years', fees: 140000 },
        { courseName: 'B.Tech Electronics', duration: '4 Years', fees: 140000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 115000 },
      ],
    },
    {
      name: 'IIIT Hyderabad',
      image: 'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=800&auto=format&fit=crop',
      description: 'International Institute of Information Technology Hyderabad is a deemed university specializing in Information Technology and its applications. Known for cutting-edge AI and data science research.',
      state: 'Telangana',
      city: 'Hyderabad',
      fees: 380000,
      rating: 4.65,
      nirfRanking: 28,
      naacGrade: 'A',
      averagePackage: 18.5,
      highestPackage: 0.95,
      placementPercentage: 97,
      facilities: ['Hostel', 'Library', 'Research Labs', 'Sports', 'Medical', 'WiFi', 'Innovation Hub'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 380000 },
        { courseName: 'B.Tech Electronics', duration: '4 Years', fees: 380000 },
        { courseName: 'M.Tech Artificial Intelligence', duration: '2 Years', fees: 280000 },
        { courseName: 'PhD', duration: '3-5 Years', fees: 150000 },
      ],
    },
    {
      name: 'Thapar Institute of Engineering and Technology',
      image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&auto=format&fit=crop',
      description: 'Thapar Institute of Engineering and Technology, Patiala is a deemed private university with a strong reputation for engineering education and research. Known for high placements in tech companies.',
      state: 'Punjab',
      city: 'Patiala',
      fees: 520000,
      rating: 4.5,
      nirfRanking: 35,
      naacGrade: 'A',
      averagePackage: 14.2,
      highestPackage: 0.72,
      placementPercentage: 91,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Cafeteria'],
      courses: [
        { courseName: 'B.E. Computer Science', duration: '4 Years', fees: 520000 },
        { courseName: 'B.E. Electronics', duration: '4 Years', fees: 520000 },
        { courseName: 'B.E. Mechanical', duration: '4 Years', fees: 520000 },
        { courseName: 'MBA', duration: '2 Years', fees: 380000 },
      ],
    },
    {
      name: 'VIT Vellore',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&auto=format&fit=crop',
      description: 'Vellore Institute of Technology is a private deemed university known for its massive campus, diverse student body from across India and abroad, and strong industry connections.',
      state: 'Tamil Nadu',
      city: 'Vellore',
      fees: 395000,
      rating: 4.4,
      nirfRanking: 11,
      naacGrade: 'A++',
      averagePackage: 11.5,
      highestPackage: 0.65,
      placementPercentage: 89,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports Arena', 'Medical', 'WiFi', 'Food Court'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 395000 },
        { courseName: 'B.Tech Biomedical Engineering', duration: '4 Years', fees: 395000 },
        { courseName: 'MBA', duration: '2 Years', fees: 320000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 280000 },
      ],
    },
    {
      name: 'SRM Institute of Science and Technology',
      image: 'https://images.unsplash.com/photo-1583373834259-46cc92173cb7?w=800&auto=format&fit=crop',
      description: 'SRM Institute of Science and Technology is a deemed private university in Chennai with a large campus and strong focus on engineering, management, and health sciences education.',
      state: 'Tamil Nadu',
      city: 'Chennai',
      fees: 360000,
      rating: 4.2,
      nirfRanking: 20,
      naacGrade: 'A++',
      averagePackage: 10.8,
      highestPackage: 0.55,
      placementPercentage: 86,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Hospital', 'WiFi', 'Shopping Center'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 360000 },
        { courseName: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 360000 },
        { courseName: 'MBBS', duration: '5.5 Years', fees: 800000 },
        { courseName: 'MBA', duration: '2 Years', fees: 290000 },
      ],
    },
    {
      name: 'COEP Technological University',
      image: 'https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=800&auto=format&fit=crop',
      description: 'College of Engineering Pune (COEP) is one of the oldest and most prestigious engineering colleges in Asia, established in 1854. Now an autonomous university, it is ranked among the top government colleges in Maharashtra.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 115000,
      rating: 4.7,
      nirfRanking: 73,
      naacGrade: 'A+',
      averagePackage: 14.5,
      highestPackage: 0.72,
      placementPercentage: 96,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'River Campus'],
      courses: [
        { courseName: 'B.Tech Computer Engineering', duration: '4 Years', fees: 115000 },
        { courseName: 'B.Tech Electronics', duration: '4 Years', fees: 115000 },
        { courseName: 'B.Tech Civil Engineering', duration: '4 Years', fees: 115000 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 95000 },
      ],
    },
    {
      name: 'VJTI Mumbai',
      image: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?w=800&auto=format&fit=crop',
      description: 'Veermata Jijabai Technological Institute (VJTI) is a premier autonomous government engineering college in Mumbai. Known for its strong alumni network in Mumbai\'s corporate sector and excellent placement record.',
      state: 'Maharashtra',
      city: 'Mumbai',
      fees: 82500,
      rating: 4.5,
      nirfRanking: 82,
      naacGrade: 'A+',
      averagePackage: 15.2,
      highestPackage: 0.62,
      placementPercentage: 94,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.Tech Computer Engineering', duration: '4 Years', fees: 82500 },
        { courseName: 'B.Tech Electronics', duration: '4 Years', fees: 82500 },
        { courseName: 'B.Tech Production Engineering', duration: '4 Years', fees: 82500 },
        { courseName: 'M.Tech', duration: '2 Years', fees: 68000 },
      ],
    },
    {
      name: 'Walchand College of Engineering',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop',
      description: 'Walchand College of Engineering, Sangli is one of the oldest autonomous government-aided engineering colleges in Maharashtra. Known for strong engineering fundamentals and excellent placement record.',
      state: 'Maharashtra',
      city: 'Sangli',
      fees: 85000,
      rating: 4.3,
      nirfRanking: 95,
      naacGrade: 'A+',
      averagePackage: 9.0,
      highestPackage: 0.35,
      placementPercentage: 87,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.E. Computer Science', duration: '4 Years', fees: 85000 },
        { courseName: 'B.E. Mechanical Engineering', duration: '4 Years', fees: 85000 },
        { courseName: 'B.E. Civil Engineering', duration: '4 Years', fees: 85000 },
        { courseName: 'M.E.', duration: '2 Years', fees: 72000 },
      ],
    },
    {
      name: 'PICT Pune',
      image: 'https://images.unsplash.com/photo-1581093196867-ca0d9d9d3a89?w=800&auto=format&fit=crop',
      description: 'Pune Institute of Computer Technology is a top-ranked private engineering college in Pune, affiliated to Savitribai Phule Pune University. Highly sought after for Computer and Electronics engineering programs.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 110000,
      rating: 4.4,
      nirfRanking: 201,
      naacGrade: 'A+',
      averagePackage: 12.8,
      highestPackage: 0.435,
      placementPercentage: 98,
      facilities: ['Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Cafeteria'],
      courses: [
        { courseName: 'B.E. Computer Engineering', duration: '4 Years', fees: 110000 },
        { courseName: 'B.E. E&TC Engineering', duration: '4 Years', fees: 110000 },
        { courseName: 'B.E. Information Technology', duration: '4 Years', fees: 110000 },
        { courseName: 'M.E. Computer Engineering', duration: '2 Years', fees: 90000 },
      ],
    },
    {
      name: 'MIT World Peace University',
      image: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e38?w=800&auto=format&fit=crop',
      description: 'MIT World Peace University (MIT-WPU) is a multi-disciplinary private university in Pune offering engineering, management, design, and liberal arts programs with strong industry connections.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 285000,
      rating: 4.1,
      nirfRanking: 120,
      naacGrade: 'A+',
      averagePackage: 8.5,
      highestPackage: 0.42,
      placementPercentage: 84,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi', 'Auditorium'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 285000 },
        { courseName: 'MBA', duration: '2 Years', fees: 350000 },
        { courseName: 'B.Des', duration: '4 Years', fees: 265000 },
        { courseName: 'BBA', duration: '3 Years', fees: 180000 },
      ],
    },
    {
      name: 'PCCOE Pune',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop',
      description: 'Pimpri Chinchwad College of Engineering (PCCOE) is an autonomous engineering college in the Pimpri-Chinchwad industrial belt near Pune. Benefits from strong industry proximity to major auto and manufacturing companies.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 98000,
      rating: 4.0,
      nirfRanking: 250,
      naacGrade: 'A',
      averagePackage: 7.8,
      highestPackage: 0.28,
      placementPercentage: 81,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.E. Computer Engineering', duration: '4 Years', fees: 98000 },
        { courseName: 'B.E. Mechanical Engineering', duration: '4 Years', fees: 98000 },
        { courseName: 'B.E. Electronics', duration: '4 Years', fees: 98000 },
        { courseName: 'MBA', duration: '2 Years', fees: 145000 },
      ],
    },
    {
      name: 'Bharati Vidyapeeth College of Engineering',
      image: 'https://images.unsplash.com/photo-1592303637753-ce1e6b8a0ffb?w=800&auto=format&fit=crop',
      description: 'Bharati Vidyapeeth Deemed University College of Engineering, Pune is a well-established private engineering institution with comprehensive programs and modern infrastructure in the heart of Pune.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 165000,
      rating: 3.9,
      nirfRanking: 300,
      naacGrade: 'A',
      averagePackage: 7.2,
      highestPackage: 0.24,
      placementPercentage: 78,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Medical', 'WiFi'],
      courses: [
        { courseName: 'B.E. Computer Science', duration: '4 Years', fees: 165000 },
        { courseName: 'B.E. IT', duration: '4 Years', fees: 165000 },
        { courseName: 'B.E. Mechanical', duration: '4 Years', fees: 165000 },
        { courseName: 'MBA', duration: '2 Years', fees: 195000 },
      ],
    },
    {
      name: 'DY Patil International University',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop',
      description: 'D. Y. Patil International University, Akurdi, Pune is a private deemed university offering engineering, management, and health science programs with a focus on global standards and entrepreneurship.',
      state: 'Maharashtra',
      city: 'Pune',
      fees: 320000,
      rating: 3.8,
      nirfRanking: 350,
      naacGrade: 'A',
      averagePackage: 6.5,
      highestPackage: 0.22,
      placementPercentage: 75,
      facilities: ['Hostel', 'Library', 'Labs', 'Sports', 'Hospital', 'WiFi', 'Innovation Lab'],
      courses: [
        { courseName: 'B.Tech Computer Science', duration: '4 Years', fees: 320000 },
        { courseName: 'MBA', duration: '2 Years', fees: 380000 },
        { courseName: 'MBBS', duration: '5.5 Years', fees: 900000 },
        { courseName: 'B.Sc Nursing', duration: '4 Years', fees: 220000 },
      ],
    },
  ];

  // ─── Seed Colleges ─────────────────────────────────────────
  const createdColleges: { id: string; name: string }[] = [];

  for (const collegeData of collegesData) {
    const { courses, ...collegeFields } = collegeData;

    const college = await prisma.college.upsert({
      where: { id: (await prisma.college.findFirst({ where: { name: collegeFields.name } }))?.id ?? 'nonexistent' },
      update: { ...collegeFields },
      create: {
        ...collegeFields,
        courses: {
          create: courses,
        },
      },
    });

    createdColleges.push({ id: college.id, name: college.name });
    console.log(`✅ Seeded: ${college.name}`);
  }

  console.log(`\n✅ ${createdColleges.length} colleges seeded`);

  // ─── Seed Reviews ──────────────────────────────────────────
  const reviewsData = [
    { rating: 5.0, comment: 'Absolutely world-class institution. The research opportunities and faculty quality is unmatched anywhere in India. Placements were exceptional with multiple international offers.' },
    { rating: 4.5, comment: 'Great campus life and rigorous academics. The peer learning environment here is unlike any other college. Industry exposure through internships is excellent.' },
    { rating: 4.8, comment: 'Best decision of my life to study here. The alumni network has been invaluable for my career. Infrastructure and labs are state of the art.' },
    { rating: 4.2, comment: 'Academics are very demanding but rewarding. The placement cell works hard for every student. Campus life is vibrant with hundreds of clubs and activities.' },
    { rating: 4.6, comment: 'Excellent faculty and curriculum. The practical learning approach here prepares you well for the industry. Hostel facilities are comfortable.' },
  ];

  let reviewCount = 0;
  for (const college of createdColleges) {
    const numReviews = Math.floor(Math.random() * 3) + 3; // 3-5 reviews per college
    for (let i = 0; i < numReviews; i++) {
      const review = reviewsData[i % reviewsData.length];
      await prisma.review.create({
        data: {
          collegeId: college.id,
          userId: student.id,
          rating: review.rating - (Math.random() * 0.5),
          comment: review.comment,
        },
      });
      reviewCount++;
    }
  }

  console.log(`✅ ${reviewCount} reviews seeded`);
  console.log('\n🎉 Database seeded successfully!');
  console.log('\n📋 Demo Accounts:');
  console.log('   Student: student@collegecompass.com / student123');
  console.log('   Admin:   admin@collegecompass.com / admin123');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
