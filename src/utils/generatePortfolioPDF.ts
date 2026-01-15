import jsPDF from 'jspdf';

export const generatePortfolioPDF = () => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1920, 1080]
  });

  const pageWidth = 1920;
  const pageHeight = 1080;

  // ==================== PAGE 1: ARTISAN COFFEE HOUSE ====================
  // Dark moody aesthetic with warm accents
  
  // Background
  doc.setFillColor(18, 18, 22);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Decorative coffee bean shapes (abstract circles)
  doc.setFillColor(139, 90, 43);
  doc.circle(1700, 200, 80, 'F');
  doc.setFillColor(101, 67, 33);
  doc.circle(1750, 320, 50, 'F');
  doc.setFillColor(160, 82, 45);
  doc.circle(1620, 280, 35, 'F');

  // Navigation bar
  doc.setFillColor(25, 25, 30);
  doc.rect(0, 0, pageWidth, 80, 'F');
  
  // Logo
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('ROASTED & CO.', 80, 50);

  // Nav links
  doc.setTextColor(200, 200, 200);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'normal');
  doc.text('Menu', 1400, 50);
  doc.text('About', 1500, 50);
  doc.text('Locations', 1600, 50);
  
  // CTA button in nav
  doc.setFillColor(139, 90, 43);
  doc.roundedRect(1720, 25, 140, 45, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text('Order Now', 1755, 55);

  // Hero section
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'normal');
  doc.text('ARTISAN COFFEE SINCE 1987', 100, 280);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(72);
  doc.setFont('helvetica', 'bold');
  doc.text('Crafted With', 100, 380);
  doc.text('Passion', 100, 460);

  doc.setTextColor(180, 180, 180);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'normal');
  doc.text('Experience the perfect blend of tradition and innovation.', 100, 520);
  doc.text('Every cup tells a story of dedication and craft.', 100, 550);

  // Hero CTA buttons
  doc.setFillColor(139, 90, 43);
  doc.roundedRect(100, 600, 200, 60, 10, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Explore Menu', 140, 640);

  doc.setDrawColor(139, 90, 43);
  doc.setLineWidth(2);
  doc.roundedRect(330, 600, 200, 60, 10, 10, 'S');
  doc.setTextColor(212, 175, 55);
  doc.text('Our Story', 390, 640);

  // Featured products section
  doc.setFillColor(25, 25, 30);
  doc.roundedRect(100, 720, 350, 280, 15, 15, 'F');
  doc.setFillColor(35, 35, 40);
  doc.roundedRect(120, 740, 310, 160, 10, 10, 'F');
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(14);
  doc.text('SIGNATURE BLEND', 200, 940);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('Ethiopian Dark Roast', 160, 970);

  doc.setFillColor(25, 25, 30);
  doc.roundedRect(480, 720, 350, 280, 15, 15, 'F');
  doc.setFillColor(35, 35, 40);
  doc.roundedRect(500, 740, 310, 160, 10, 10, 'F');
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(14);
  doc.text('SEASONAL SPECIAL', 580, 940);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('Maple Cinnamon Latte', 530, 970);

  doc.setFillColor(25, 25, 30);
  doc.roundedRect(860, 720, 350, 280, 15, 15, 'F');
  doc.setFillColor(35, 35, 40);
  doc.roundedRect(880, 740, 310, 160, 10, 10, 'F');
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(14);
  doc.text('COLD BREW', 990, 940);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('Nitro Cold Brew', 920, 970);

  // Right side coffee cup mockup area
  doc.setFillColor(30, 30, 35);
  doc.roundedRect(900, 200, 450, 450, 20, 20, 'F');
  doc.setFillColor(50, 50, 55);
  doc.circle(1125, 425, 150, 'F');
  doc.setFillColor(70, 50, 30);
  doc.circle(1125, 425, 120, 'F');
  doc.setFillColor(90, 60, 40);
  doc.circle(1125, 425, 80, 'F');

  // Brand label
  doc.setFillColor(0, 0, 0);
  doc.roundedRect(60, 1020, 300, 40, 5, 5, 'F');
  doc.setTextColor(150, 150, 150);
  doc.setFontSize(12);
  doc.text('Design Concept: Roasted & Co. Coffee House', 80, 1045);

  // ==================== PAGE 2: ELITE FITNESS STUDIO ====================
  doc.addPage([1920, 1080], 'landscape');

  // Gradient-like background (dark to slightly lighter)
  doc.setFillColor(8, 8, 12);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Accent gradient overlay (simulated with shapes)
  doc.setFillColor(20, 0, 40);
  doc.rect(0, 0, pageWidth * 0.6, pageHeight, 'F');

  // Geometric accent lines
  doc.setDrawColor(138, 43, 226);
  doc.setLineWidth(3);
  doc.line(0, 400, 600, 0);
  doc.setDrawColor(75, 0, 130);
  doc.setLineWidth(2);
  doc.line(0, 500, 700, 0);
  
  // Navigation
  doc.setFillColor(15, 15, 20);
  doc.rect(0, 0, pageWidth, 90, 'F');

  // Logo
  doc.setTextColor(138, 43, 226);
  doc.setFontSize(32);
  doc.setFont('helvetica', 'bold');
  doc.text('APEX', 80, 55);
  doc.setTextColor(255, 255, 255);
  doc.text('FIT', 175, 55);

  // Nav links
  doc.setTextColor(180, 180, 180);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'normal');
  doc.text('Programs', 1300, 55);
  doc.text('Trainers', 1420, 55);
  doc.text('Pricing', 1530, 55);
  doc.text('Contact', 1630, 55);
  
  // CTA
  doc.setFillColor(138, 43, 226);
  doc.roundedRect(1740, 25, 140, 50, 25, 25, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('Join Now', 1775, 58);

  // Hero content
  doc.setTextColor(138, 43, 226);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('TRANSFORM YOUR BODY. TRANSFORM YOUR LIFE.', 100, 300);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(80);
  doc.text('UNLEASH', 100, 420);
  doc.text('YOUR', 100, 510);
  doc.setTextColor(138, 43, 226);
  doc.text('POTENTIAL', 100, 600);

  doc.setTextColor(150, 150, 160);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'normal');
  doc.text('Join the elite. Our world-class trainers and cutting-edge', 100, 670);
  doc.text('facilities will push you beyond your limits.', 100, 700);

  // Stats row
  doc.setTextColor(138, 43, 226);
  doc.setFontSize(48);
  doc.setFont('helvetica', 'bold');
  doc.text('500+', 100, 820);
  doc.text('50+', 350, 820);
  doc.text('98%', 580, 820);

  doc.setTextColor(150, 150, 160);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('Active Members', 100, 850);
  doc.text('Expert Trainers', 350, 850);
  doc.text('Success Rate', 580, 850);

  // CTA buttons
  doc.setFillColor(138, 43, 226);
  doc.roundedRect(100, 900, 220, 65, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Start Free Trial', 145, 942);

  doc.setDrawColor(138, 43, 226);
  doc.setLineWidth(2);
  doc.roundedRect(350, 900, 220, 65, 8, 8, 'S');
  doc.setTextColor(138, 43, 226);
  doc.text('View Programs', 400, 942);

  // Right side - Image placeholder with overlay
  doc.setFillColor(20, 20, 28);
  doc.roundedRect(850, 150, 600, 700, 20, 20, 'F');
  
  // Simulated athlete silhouette (abstract shapes)
  doc.setFillColor(40, 40, 50);
  doc.circle(1150, 400, 180, 'F');
  doc.setFillColor(50, 50, 60);
  doc.roundedRect(1050, 400, 200, 350, 10, 10, 'F');
  
  // Neon glow effect
  doc.setDrawColor(138, 43, 226);
  doc.setLineWidth(4);
  doc.roundedRect(855, 155, 590, 690, 18, 18, 'S');

  // Program cards at bottom right
  doc.setFillColor(25, 25, 35);
  doc.roundedRect(1500, 300, 350, 120, 12, 12, 'F');
  doc.setFillColor(138, 43, 226);
  doc.roundedRect(1520, 320, 50, 50, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('HIIT Training', 1590, 355);
  doc.setTextColor(120, 120, 130);
  doc.setFontSize(14);
  doc.text('Burn fat, build endurance', 1590, 385);

  doc.setFillColor(25, 25, 35);
  doc.roundedRect(1500, 450, 350, 120, 12, 12, 'F');
  doc.setFillColor(75, 0, 130);
  doc.roundedRect(1520, 470, 50, 50, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Strength & Power', 1590, 505);
  doc.setTextColor(120, 120, 130);
  doc.setFontSize(14);
  doc.text('Build muscle, gain strength', 1590, 535);

  doc.setFillColor(25, 25, 35);
  doc.roundedRect(1500, 600, 350, 120, 12, 12, 'F');
  doc.setFillColor(100, 50, 150);
  doc.roundedRect(1520, 620, 50, 50, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Yoga & Recovery', 1590, 655);
  doc.setTextColor(120, 120, 130);
  doc.setFontSize(14);
  doc.text('Restore and rejuvenate', 1590, 685);

  // Brand label
  doc.setFillColor(0, 0, 0);
  doc.roundedRect(60, 1020, 280, 40, 5, 5, 'F');
  doc.setTextColor(150, 150, 150);
  doc.setFontSize(12);
  doc.text('Design Concept: Apex Fit Fitness Studio', 80, 1045);

  // ==================== PAGE 3: GREENSCAPE LANDSCAPING ====================
  doc.addPage([1920, 1080], 'landscape');

  // Nature-inspired gradient background
  doc.setFillColor(15, 25, 20);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Organic shapes (leaves/nature elements)
  doc.setFillColor(34, 87, 46);
  doc.circle(1800, 100, 200, 'F');
  doc.setFillColor(25, 70, 35);
  doc.circle(1650, 250, 120, 'F');
  doc.setFillColor(30, 80, 40);
  doc.circle(1850, 350, 80, 'F');

  // Bottom organic shape
  doc.setFillColor(20, 50, 30);
  doc.circle(200, 1100, 300, 'F');
  doc.setFillColor(18, 45, 28);
  doc.circle(500, 1150, 200, 'F');

  // Navigation
  doc.setFillColor(10, 20, 15);
  doc.rect(0, 0, pageWidth, 85, 'F');

  // Logo with leaf icon (simulated)
  doc.setFillColor(76, 175, 80);
  doc.circle(95, 42, 20, 'F');
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(30);
  doc.setFont('helvetica', 'bold');
  doc.text('GreenScape', 130, 52);

  // Nav links
  doc.setTextColor(180, 200, 185);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'normal');
  doc.text('Services', 1280, 52);
  doc.text('Portfolio', 1390, 52);
  doc.text('About', 1490, 52);
  doc.text('Reviews', 1580, 52);
  
  // CTA
  doc.setFillColor(76, 175, 80);
  doc.roundedRect(1700, 22, 170, 50, 25, 25, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('Free Estimate', 1730, 55);

  // Hero section with split layout
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('PROFESSIONAL LANDSCAPING SERVICES', 100, 260);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(68);
  doc.text('Transform Your', 100, 360);
  doc.text('Outdoor Space', 100, 440);

  doc.setTextColor(150, 180, 160);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'normal');
  doc.text('From stunning garden designs to complete landscape', 100, 510);
  doc.text('renovations, we bring your outdoor vision to life.', 100, 540);

  // Feature badges
  doc.setFillColor(25, 45, 35);
  doc.roundedRect(100, 590, 180, 45, 22, 22, 'F');
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(14);
  doc.text('Licensed & Insured', 130, 620);

  doc.setFillColor(25, 45, 35);
  doc.roundedRect(300, 590, 190, 45, 22, 22, 'F');
  doc.text('15+ Years Experience', 320, 620);

  doc.setFillColor(25, 45, 35);
  doc.roundedRect(510, 590, 170, 45, 22, 22, 'F');
  doc.text('Free Consultations', 530, 620);

  // CTA buttons
  doc.setFillColor(76, 175, 80);
  doc.roundedRect(100, 680, 220, 65, 10, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Get Started', 160, 722);

  doc.setDrawColor(76, 175, 80);
  doc.setLineWidth(2);
  doc.roundedRect(350, 680, 220, 65, 10, 10, 'S');
  doc.setTextColor(76, 175, 80);
  doc.text('View Our Work', 395, 722);

  // Services grid
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('Our Services', 100, 830);

  // Service cards
  doc.setFillColor(20, 40, 30);
  doc.roundedRect(100, 860, 200, 140, 12, 12, 'F');
  doc.setFillColor(76, 175, 80);
  doc.roundedRect(120, 880, 45, 45, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('Lawn Care', 120, 960);
  doc.setTextColor(130, 160, 140);
  doc.setFontSize(12);
  doc.text('Mowing, edging, and', 120, 980);

  doc.setFillColor(20, 40, 30);
  doc.roundedRect(320, 860, 200, 140, 12, 12, 'F');
  doc.setFillColor(56, 142, 60);
  doc.roundedRect(340, 880, 45, 45, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('Garden Design', 340, 960);
  doc.setTextColor(130, 160, 140);
  doc.setFontSize(12);
  doc.text('Custom landscapes', 340, 980);

  doc.setFillColor(20, 40, 30);
  doc.roundedRect(540, 860, 200, 140, 12, 12, 'F');
  doc.setFillColor(46, 125, 50);
  doc.roundedRect(560, 880, 45, 45, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text('Hardscaping', 560, 960);
  doc.setTextColor(130, 160, 140);
  doc.setFontSize(12);
  doc.text('Patios, walkways', 560, 980);

  // Right side - Gallery mockup
  doc.setFillColor(25, 45, 35);
  doc.roundedRect(850, 180, 500, 380, 20, 20, 'F');
  doc.setFillColor(40, 80, 50);
  doc.roundedRect(870, 200, 460, 340, 15, 15, 'F');

  // Secondary images
  doc.setFillColor(25, 45, 35);
  doc.roundedRect(1380, 180, 240, 180, 15, 15, 'F');
  doc.setFillColor(50, 90, 60);
  doc.roundedRect(1395, 195, 210, 150, 10, 10, 'F');

  doc.setFillColor(25, 45, 35);
  doc.roundedRect(1380, 380, 240, 180, 15, 15, 'F');
  doc.setFillColor(45, 85, 55);
  doc.roundedRect(1395, 395, 210, 150, 10, 10, 'F');

  // Testimonial card
  doc.setFillColor(20, 40, 30);
  doc.roundedRect(850, 600, 500, 150, 15, 15, 'F');
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(24);
  doc.text('*****', 880, 650);
  doc.setTextColor(200, 220, 210);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'italic');
  doc.text('"They transformed our backyard into a paradise.', 880, 690);
  doc.text('Highly recommend their services!"', 880, 715);
  doc.setTextColor(150, 180, 160);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('- Sarah M., Westchester', 880, 740);

  // Contact info bar
  doc.setFillColor(10, 25, 18);
  doc.roundedRect(1380, 600, 480, 150, 15, 15, 'F');
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Ready to Start?', 1410, 650);
  doc.setTextColor(180, 200, 185);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('(914) 555-LAWN', 1410, 690);
  doc.text('hello@greenscape.com', 1410, 720);

  // Brand label
  doc.setFillColor(0, 0, 0);
  doc.roundedRect(60, 1020, 320, 40, 5, 5, 'F');
  doc.setTextColor(150, 150, 150);
  doc.setFontSize(12);
  doc.text('Design Concept: GreenScape Landscaping Co.', 80, 1045);

  // Save the PDF
  doc.save('Wyatts_Web_Design_Portfolio.pdf');
};
