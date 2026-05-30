import { jsPDF } from 'jspdf';

interface CollegePDFData {
  name: string;
  city: string;
  state: string;
  fees: number;
  rating: number;
  nirfRanking?: number | null;
  naacGrade?: string | null;
  averagePackage: number;
  highestPackage: number;
  placementPercentage: number;
  facilities: string[];
  description: string;
  courses: { courseName: string; duration: string; fees: number }[];
}

export function exportCollegeDetailPDF(college: CollegePDFData) {
  const doc = new jsPDF();
  let yPos = 20;

  // Header Background
  doc.setFillColor(19, 27, 46); // Primary dark navy color #131b2e
  doc.rect(0, 0, 210, 45, 'F');

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(college.name, 20, 20);

  // Subtitle (Location)
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(`${college.city}, ${college.state}`, 20, 30);

  // Divider line
  doc.setDrawColor(255, 255, 255);
  doc.line(20, 35, 190, 35);

  // Accreditations in header
  const rankings = [
    college.nirfRanking ? `NIRF Rank: #${college.nirfRanking}` : null,
    college.naacGrade ? `NAAC Grade: ${college.naacGrade}` : null,
  ].filter(Boolean).join('  |  ');
  doc.text(rankings, 20, 40);

  // Reset text color
  doc.setTextColor(19, 27, 46);

  // About Section
  yPos = 55;
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('About Institution', 20, yPos);
  
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  
  // Split description text to fit page width
  const splitDesc = doc.splitTextToSize(college.description, 170);
  yPos += 8;
  doc.text(splitDesc, 20, yPos);
  yPos += (splitDesc.length * 5) + 5;

  // Quick Stats Table
  doc.setTextColor(19, 27, 46);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Key Statistics', 20, yPos);
  yPos += 8;

  const stats = [
    { label: 'Avg Fees (Annual)', value: `INR ${college.fees.toLocaleString('en-IN')}` },
    { label: 'Average Package', value: `${college.averagePackage} LPA` },
    { label: 'Highest Package', value: `${college.highestPackage} LPA` },
    { label: 'Placement Rate', value: `${college.placementPercentage}%` },
    { label: 'User Rating', value: `${college.rating} / 5.0` },
  ];

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(11);
  stats.forEach((stat) => {
    doc.setTextColor(100, 100, 100);
    doc.text(stat.label, 20, yPos);
    doc.setTextColor(0, 0, 0);
    doc.setFont('Helvetica', 'bold');
    doc.text(stat.value, 110, yPos);
    doc.setFont('Helvetica', 'normal');
    
    // Draw a thin separator line
    doc.setDrawColor(230, 230, 230);
    doc.line(20, yPos + 2, 190, yPos + 2);
    yPos += 8;
  });

  yPos += 5;

  // Facilities
  doc.setTextColor(19, 27, 46);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Campus Facilities', 20, yPos);
  yPos += 8;

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  const facilitiesStr = college.facilities.join(', ');
  const splitFacilities = doc.splitTextToSize(facilitiesStr, 170);
  doc.text(splitFacilities, 20, yPos);
  yPos += (splitFacilities.length * 5) + 10;

  // Courses Section
  if (college.courses && college.courses.length > 0) {
    // Check if we need to add a new page
    if (yPos > 220) {
      doc.addPage();
      yPos = 20;
    }

    doc.setTextColor(19, 27, 46);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Courses & Fees', 20, yPos);
    yPos += 10;

    // Table Header
    doc.setFillColor(240, 242, 245);
    doc.rect(20, yPos - 5, 170, 8, 'F');
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Course Name', 22, yPos);
    doc.text('Duration', 110, yPos);
    doc.text('Fees (Annual)', 150, yPos);
    yPos += 8;

    doc.setFont('Helvetica', 'normal');
    college.courses.forEach((course) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(course.courseName, 22, yPos);
      doc.text(course.duration, 110, yPos);
      doc.text(`INR ${course.fees.toLocaleString('en-IN')}`, 150, yPos);
      
      doc.setDrawColor(240, 240, 240);
      doc.line(20, yPos + 2, 190, yPos + 2);
      yPos += 8;
    });
  }

  // Save the PDF
  doc.save(`${college.name.replace(/\s+/g, '_')}_details.pdf`);
}

export function exportComparisonPDF(colleges: CollegePDFData[]) {
  const doc = new jsPDF('landscape'); // Landscape is better for comparisons
  let yPos = 25;

  // Title
  doc.setFillColor(19, 27, 46); // Primary Navy
  doc.rect(0, 0, 297, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('College Comparison Matrix', 20, 20);

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Generated on ${new Date().toLocaleDateString()} by CollegeCompass India`, 20, 30);

  doc.setTextColor(0, 0, 0);
  yPos = 55;

  // Setup Column Widths
  const paramColWidth = 50;
  const valColWidth = (297 - 40 - paramColWidth) / colleges.length;

  // Table Row draw helper
  const drawRow = (label: string, values: string[], isHeader = false) => {
    if (yPos > 185) {
      doc.addPage();
      yPos = 25;
    }

    if (isHeader) {
      doc.setFillColor(240, 242, 245);
      doc.rect(20, yPos - 6, 257, 10, 'F');
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
    } else {
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10);
    }

    // Param name
    doc.setTextColor(isHeader ? 19 : 80, isHeader ? 27 : 80, isHeader ? 46 : 80);
    doc.text(label, 22, yPos);

    // Values for each college
    doc.setTextColor(0, 0, 0);
    if (!isHeader) doc.setFont('Helvetica', 'bold');
    
    values.forEach((val, idx) => {
      const xPos = 20 + paramColWidth + (idx * valColWidth);
      const splitVal = doc.splitTextToSize(val, valColWidth - 5);
      doc.text(splitVal, xPos + 2, yPos);
    });

    // Draw separator line
    doc.setDrawColor(220, 220, 220);
    doc.line(20, yPos + 4, 277, yPos + 4);
    yPos += 12;
  };

  // Header Row (College Names)
  drawRow('Parameters', colleges.map(c => c.name), true);

  // Comparison Rows
  drawRow('Location', colleges.map(c => `${c.city}, ${c.state}`));
  drawRow('Annual Fees', colleges.map(c => `INR ${c.fees.toLocaleString('en-IN')}`));
  drawRow('Avg Package', colleges.map(c => `${c.averagePackage} LPA`));
  drawRow('Highest Package', colleges.map(c => `${c.highestPackage} LPA`));
  drawRow('Placement Rate', colleges.map(c => `${c.placementPercentage}%`));
  drawRow('NIRF Ranking', colleges.map(c => c.nirfRanking ? `#${c.nirfRanking}` : 'N/A'));
  drawRow('NAAC Grade', colleges.map(c => c.naacGrade || 'N/A'));
  drawRow('User Rating', colleges.map(c => `${c.rating} / 5.0`));
  drawRow('Key Facilities', colleges.map(c => c.facilities.slice(0, 4).join(', ')));

  // Save the PDF
  doc.save('college_comparison_matrix.pdf');
}
