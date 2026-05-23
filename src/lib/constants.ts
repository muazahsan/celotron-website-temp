export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/technology", label: "Technology" },
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/clinical-validation", label: "Clinical Validation" },
  { href: "/about", label: "About" },
  { href: "/founders", label: "Founders" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
  { href: "/partner-portal", label: "Partner Portal" },
] as const;

export const FOUNDERS = [
  {
    name: "Dr. Gowthami Jawahar",
    role: "CO-FOUNDER & CEO",
    degree: "MDS, REGENERATIVE MEDICINE",
    initials: "GJ",
    bio: "Inspired by her grandmother experiencing breast tissue loss, she pursued medical training. Completing MDS focusing on tissue automation, she was awarded Department of Science & Technology (DST) grants through VIT-TBI, focusing on biophysics sensing and forensic bioprinting.",
    focus: "Biological & Clinical Strategy",
    areas: ["Regenerative Medicine", "Tissue Engineering", "Biomedical Research", "Patient-Focused Innovation"],
  },
  {
    name: "Dr. Pradeepkumar Sundarraj",
    role: "ENGINEERING DIRECTOR",
    degree: "PH.D., MECHANICAL ENGINEERING",
    initials: "PS",
    bio: "Directs hardware and thermodynamic control systems. Recipient of the Bhaskara Advanced Solar Energy Fellowship, he researched structural thermodynamics at the German Aerospace Center (DLR) and NREL (USA), scaling custom bioprinters to maintain stem-cell viability. Founder of Kelvin6k.",
    focus: "Thermodynamics & Hardware",
    areas: ["Mechanical Engineering", "Thermodynamics", "Additive Manufacturing", "Precision Systems"],
  },
  {
    name: "Pragadeesh Shanmuganathan",
    role: "DIRECTOR & STRATEGIST",
    degree: "OPERATIONAL GOVERNANCE",
    initials: "PS",
    bio: "Manages operations, governance, and institutional alliances. Directorships span several active engineering firms (Kelvin6k, Invnsun Technologies, Smarterz Lab), focusing on scaling cleanroom infrastructure and regulatory compliance in the biotech sector.",
    focus: "Corporate Scaling & Partnerships",
    areas: ["Operations", "Scaling", "Infrastructure", "Institutional Coordination"],
  },
] as const;

export const PRODUCTS = [
  {
    id: "rx-1",
    title: "CELUTRON RECONFIGURABLE BIOPRINTER RX-1",
    category: "Bioprinters",
    description: "A modular extrusion-based bioprinter with reconfigurable printheads, integrated thermal control, and precision XYZ motion systems for patient-specific tissue fabrication.",
    application: "Tissue engineering, organ scaffold printing, research bioprinting",
    specs: [
      { label: "XYZ Resolution", value: "10 μm" },
      { label: "Nozzle Temp Range", value: "4°C – 80°C" },
      { label: "Extrusion Paths", value: "Modular (Single / Dual / Co-axial)" },
      { label: "Safety Standard", value: "IEC 60601 compliant" },
    ],
    regulatory: "Pre-clinical validation",
  },
  {
    id: "gelma-s",
    title: "AUTOLOGOUS BIOINK MATRIX GelMA-S",
    category: "Bioinks",
    description: "Patient-derived stem cell encapsulated bioink with GelMA & proteoglycan matrix, optimized for post-extrusion cell viability above 95%.",
    application: "Autologous tissue printing, stem cell delivery, wound healing",
    specs: [
      { label: "Cell Viability", value: ">95% post-extrusion" },
      { label: "Matrix", value: "GelMA & Proteoglycans" },
      { label: "Shear Thinning Index", value: "<0.1" },
      { label: "Cell Source", value: "Patient autologous stem cells" },
    ],
    regulatory: "GLP validated",
  },
  {
    id: "b-10",
    title: "LAYERED CLINICAL BIOMEMBRANE B-10",
    category: "Biomembranes",
    description: "Multi-layered keratinocyte & fibroblast biomembrane with Type I Collagen & Elastin strut matrix, engineered for controlled biodegradation.",
    application: "Wound coverage, tissue barriers, regenerative scaffolds",
    specs: [
      { label: "Structure", value: "Layered keratinocyte & fibroblast" },
      { label: "Strut Matrix", value: "Type I Collagen & Elastin" },
      { label: "Pore Diameter", value: "10 – 200 μm" },
      { label: "Biodegradation Target", value: "14 days" },
    ],
    regulatory: "Pre-clinical validation",
  },
  {
    id: "bs-4",
    title: "FRESH BONE SCAFFOLD BS-4",
    category: "Bone Scaffolds",
    description: "Mineralized suspended-deposition bone scaffold using hydroxyapatite & alginate composite with controlled porosity for orthopedic applications.",
    application: "Orthopedic reconstruction, bone defect repair, load-bearing scaffolds",
    specs: [
      { label: "Strut Material", value: "Hydroxyapatite & Alginate" },
      { label: "Porosity Range", value: "50% – 90%" },
      { label: "Compressive Strength", value: "1.5 MPa" },
      { label: "Deposition Method", value: "FRESH suspended printing" },
    ],
    regulatory: "Research grade",
  },
] as const;

export const COMPLIANCE_FRAMEWORKS = [
  {
    code: "CDSCO",
    name: "Central Drugs Standard Control Organisation",
    description: "India's national regulatory body for pharmaceuticals and medical devices. Celutron's bioprinting systems and biomembranes align with CDSCO's regulatory pathways for clinical-grade medical devices.",
    status: "Compliant",
    requirements: ["Device classification filing", "Clinical trial authorization", "Good Manufacturing Practice (GMP) certification", "Post-market surveillance protocols"],
  },
  {
    code: "ISO 13485",
    name: "Quality Management Systems",
    description: "International standard for quality management systems specific to the medical device industry. Ensures consistent design, development, production, and delivery of medical devices.",
    status: "Certified",
    requirements: ["Design & development controls", "Supplier management", "Document control systems", "Corrective & preventive actions (CAPA)"],
  },
  {
    code: "IEC 60601",
    name: "Medical Electrical Equipment Safety",
    description: "Safety standard for medical electrical equipment. Celutron's bioprinter complies with IEC 60601-1 requirements for high-voltage path isolation and emergency shutdown capabilities under 120ms.",
    status: "Compliant",
    requirements: ["Electrical safety isolation", "Emergency shutdown <120ms", "Leakage current limits", "Mechanical gantry lock"],
  },
  {
    code: "GLP",
    name: "Good Laboratory Practice",
    description: "Regulatory framework ensuring quality and integrity of non-clinical laboratory studies. All Celutron research data is generated under GLP-compliant conditions with full audit trails.",
    status: "Auditable",
    requirements: ["Standard Operating Procedures (SOPs)", "Equipment calibration records", "Data integrity & audit trails", "Personnel training documentation"],
  },
  {
    code: "GMP",
    name: "Good Manufacturing Practice",
    description: "Manufacturing standards ensuring products are consistently produced and controlled according to quality standards. Applied to bioink preparation and biomembrane fabrication processes.",
    status: "Active",
    requirements: ["Cleanroom ISO 5 environment", "Batch record management", "Environmental monitoring", "Sterility assurance protocols"],
  },
] as const;

export const TECH_SECTIONS = [
  {
    id: "fresh-bioprinting",
    title: "FRESH Bioprinting",
    subtitle: "Freeform Reversible Embedding of Suspended Hydrogels",
    description: "FRESH bioprinting enables fabrication of complex soft tissue structures by extruding bioink into a thermoreversible support bath. The yield-stress fluid bath flows when shear stress exceeds the yield threshold and instantly solidifies behind the nozzle, providing temporary structural support during printing.",
    features: ["Support bath printing with Herschel-Bulkley fluid mechanics", "Hydrogel stabilization for complex geometries", "Complex tissue structures without external supports", "Cell viability optimization through controlled shear stress"],
    specs: [
      { label: "Bath Type", value: "Gelatin microparticle slurry" },
      { label: "Yield Stress (τ₀)", value: "5.2 Pa" },
      { label: "Flow Index (n)", value: "0.65 (shear thinning)" },
      { label: "Resolution", value: "10 μm XYZ" },
    ],
  },
  {
    id: "reconfigurable-bioprinter",
    title: "Reconfigurable Bioprinter",
    subtitle: "Modular Multi-Material Extrusion Platform",
    description: "Celutron's reconfigurable bioprinter features hot-swappable printhead modules, integrated thermal control across the full 4°C–80°C range, and sub-micron precision motion systems. The platform supports single, dual, and co-axial extrusion configurations.",
    features: ["Modular printheads (single, dual, co-axial)", "Thermal control systems (4°C – 80°C)", "Precision motion systems (10 μm resolution)", "Customizable extrusion parameters"],
    specs: [
      { label: "Printhead Config", value: "Single / Dual / Co-axial" },
      { label: "Temperature Range", value: "4°C – 80°C" },
      { label: "Motion Resolution", value: "10 μm" },
      { label: "Safety", value: "IEC 60601 emergency stop <120ms" },
    ],
  },
  {
    id: "bioinks",
    title: "Patient-Specific Bioinks",
    subtitle: "Autologous Stem Cell Encapsulation Systems",
    description: "Celutron develops patient-derived bioink formulations based on GelMA hydrogels with proteoglycan matrices, optimized for maintaining >95% cell viability through the extrusion process. Each bioink is tuned for specific tissue types and mechanical requirements.",
    features: ["Stem-cell encapsulation in ECM hydrogels", "Collagen-based material systems", "Patient-specific tissue materials", "Shear-thinning optimization for cell protection"],
    specs: [
      { label: "Base Material", value: "GelMA + Proteoglycans" },
      { label: "Cell Viability", value: ">95% post-extrusion" },
      { label: "Shear Thinning Index", value: "<0.1" },
      { label: "Viscosity Range", value: "Tunable per tissue type" },
    ],
  },
  {
    id: "biomembranes",
    title: "Clinical Biomembranes",
    subtitle: "Layered Regenerative Tissue Barriers",
    description: "Multi-layered biomembranes combining keratinocyte and fibroblast structures with Type I Collagen & Elastin strut matrices. Engineered pore architectures (10–200 μm) enable controlled cellular attachment, nutrient transport, and targeted biodegradation timelines.",
    features: ["Tissue barrier engineering", "Regenerative scaffold structures", "Cellular attachment optimization", "Pore architecture engineering (10–200 μm)"],
    specs: [
      { label: "Cell Layers", value: "Keratinocyte + Fibroblast" },
      { label: "Matrix", value: "Type I Collagen & Elastin" },
      { label: "Pore Range", value: "10 – 200 μm" },
      { label: "Degradation", value: "14-day targeted" },
    ],
  },
  {
    id: "bone-scaffolds",
    title: "Bone Scaffold Systems",
    subtitle: "Mineralized Structural Implant Engineering",
    description: "Load-bearing bone scaffolds fabricated through FRESH suspended deposition using hydroxyapatite and alginate composites. Controlled porosity (50–90%) enables vascularization while maintaining compressive strength for orthopedic applications.",
    features: ["Hydroxyapatite composite materials", "Structural porosity control (50–90%)", "Orthopedic load-bearing applications", "FRESH-deposited scaffold architecture"],
    specs: [
      { label: "Material", value: "Hydroxyapatite & Alginate" },
      { label: "Porosity", value: "50% – 90%" },
      { label: "Compressive Strength", value: "1.5 MPa" },
      { label: "Method", value: "FRESH suspended deposition" },
    ],
  },
] as const;

export const CAREER_POSITIONS = [
  {
    title: "Senior Clinical Research Associate",
    department: "R&D VALIDATION",
    location: "CHENNAI",
    type: "FULL-TIME",
    description: "Coordinate clinical validation protocols, implement GLP/GMP records, and align with CDSCO regulatory frameworks for bioprinting systems and biomembrane products.",
    active: true,
  },
  {
    title: "Clinical Research Associate",
    department: "COMPLIANCE GATEWAY",
    location: "CHENNAI",
    type: "FULL-TIME",
    description: "Track run log calibration deviations and ethics consent documentation under Cleanroom ISO 5 guidelines for tissue engineering research operations.",
    active: true,
  },
  {
    title: "Clinical Pharmacist",
    department: "HYDROGEL FORMULATION",
    location: "CHENNAI",
    type: "FULL-TIME",
    description: "Monitor cell-seeding batch reproducibility, GelMA encapsulation parameters, and cell viability metrics across bioink formulation development cycles.",
    active: true,
  },
] as const;
