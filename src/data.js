// All the content of the site lives here. Edit the text, then save: no other file needs to change.
// Links left as '' are hidden on the page until you fill them in.
// In any text, *word* is set in italics, and Unicode sub/superscripts (Fe₃O₄, 10⁵, R²) are typeset properly.
//
// Sources (December 2026): Usama's Google Site (About, Resume, Research & Projects), the CV embedded on it,
// the first pages of the published papers, and his LinkedIn profile. The raw export is in data/.

export const name = 'Usama Ibn Aziz'

// From the CV. The Google Site shows usamaibnaziz@email.com, linked to a placeholder.
export const email = 'usamaibnaziz@gmail.com'

// As shown on the Google Site. The CV gives a different number (+8801537231393): confirm which is current.
export const phone = { label: '+880 1868-401778', href: 'tel:+8801868401778' }

export const linkedin = 'https://www.linkedin.com/in/usama-ibn-aziz-66b546278/'

// Served from public/, so it is downloaded from this site rather than from Google Drive
export const cv = 'Usama-Ibn-Aziz-CV.pdf'

// His photo, shown beside the abstract on the home page. Put the file in public/ and give its name as `src`
// (e.g. 'usama.jpg': a head-and-shoulders photo, portrait shape, at least 600 px wide). While `src` is empty
// no photo is shown. `thermal`: hovering or tapping the photo shows it in false colour, as a thermal camera
// would render it; set it to false to turn that off.
export const portrait = {
  src: '',
  alt: 'Portrait of Usama Ibn Aziz',
  caption: 'University of Chittagong',
  thermal: true,
}

// Academic profiles, in the order they appear on the contact chips. `icon` is one of those in Icon.jsx.
export const profiles = [
  { icon: 'cap', label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=WOJUB00AAAAJ&hl=en' },
  { icon: 'id', label: 'ORCID', href: 'https://orcid.org/0009-0004-2189-7440' },
  { icon: 'book', label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Usama-Ibn-Aziz' },
  { icon: 'book', label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=59455955100' },
  { icon: 'book', label: 'Web of Science', href: 'https://www.webofscience.com/wos/author/record/MVX-2678-2025' },
  { icon: 'linkedin', label: 'LinkedIn', href: linkedin },
]

// The landing section. Heat rises from the name: it is a live simulation (Fig. 1).
export const hero = {
  eyebrow: 'PhD applicant · Fall 2027',
  lead: 'I use computational fluid dynamics and machine learning to study how heat moves through fluids: nanofluids, magnetic fields and porous media.',
  meta: 'M.Sc. Applied Mathematics, University of Chittagong',
  caption: 'Natural convection rising from a heated name (Ra = 1.5 × 10⁵, Pr = 6.2), solved live in your browser.',
  hint: { mouse: 'Move the cursor to stir; click to add heat.', touch: 'Tap to add heat.' },
}

// Set like the abstract of a paper, just below the landing section
export const abstract = {
  text: 'I am an applied mathematician at the University of Chittagong, where I completed a B.Sc. in Mathematics and now study for an M.Sc. in Applied Mathematics. My research is the computational fluid dynamics of heat transfer: magnetohydrodynamic convection of hybrid nanofluids, mixed convection in cavities with shaped walls, nanofluids in heat exchangers, and the filtration of nanoplastics through porous media. I solve these problems with the finite element method in COMSOL Multiphysics and with ANSYS Fluent, and train machine learning models that predict thermal performance without a full sweep of simulations. Working with researchers at the University of Chittagong, CUET and abroad, I have five publications, two of them in Q1 journals, and four manuscripts under review; I am also building a digital twin for methane leak detection in natural gas networks. For a PhD starting in Fall 2027, I want to bring applied mathematics, computational modelling and AI together on thermal and energy systems.',
  keywords: ['computational fluid dynamics', 'heat transfer enhancement', 'nanofluids', 'magnetohydrodynamics', 'porous media', 'machine learning for thermal systems', 'digital twins'],
  // a paper's history line, read as a career: started university, started the M.Sc., the PhD to come
  history: [['Received', '2022'], ['Revised', '2026'], ['Accepted', 'your lab, Fall 2027?']],
}

// Section headings: the small label, the big title and the line beside it.
// The first section of each page is that page's title (see `pages` at the end of this file).
export const sections = {
  research: { kicker: 'Research', title: 'Three questions about how *heat* moves', lead: 'Three connected lines of work on how heat and fluid move together, each with a figure. Figures 2 and 3 are computed live as you read.' },
  papers: { kicker: 'Publications', title: 'Published *work*', lead: 'Journal articles and a conference paper, then talks. Open a paper for its methods, key results and figures.' },
  progress: { kicker: 'In progress', title: 'Under review and *still running*', lead: 'Manuscripts with journals, drafts being written, and simulations under way.' },
  methods: { kicker: 'Methods', title: 'Equations and *checks*', lead: 'The model behind the live figures, the numbers it depends on, and how my published simulations were checked.' },
  background: { kicker: 'CV', title: 'A thermal *history*', lead: 'Education and research positions, then recognition, memberships and service.' },
  skills: { kicker: 'Skills', title: 'Tools of the *trade*', lead: 'The software, programming and methods behind my work, and courses I have completed.' },
  contact: { kicker: 'Contact · PhD applications 2027', title: 'Let’s talk about *heat* and *flow*.' },
}

// Research themes. `figure` picks the picture beside each one: 'cavity', 'filter' or 'tradeoff'.
// `related` lists paper ids (from `papers` below); `next` is work in progress on the same theme.
export const cards = [
  {
    n: '01', id: 'c1', title: 'MHD convection in hybrid nanofluids', figure: 'cavity',
    short: 'How a magnetic field and a wavy wall change heat transfer in an Ag–TiO₂ hybrid nanofluid, and how well machine learning can predict it.',
    detail: 'I model steady magnetohydrodynamic natural convection in corrugated cavities with the Galerkin finite element method, sweep the Rayleigh and Hartmann numbers and the wall’s undulation, then train a Random Forest on the results, so that the Nusselt number of a new design can be predicted without new simulations. The application is thermal management of energy storage.',
    findings: ['Raising Ra increases Nu by 65–80%.', 'Raising Ha lowers Nu by 40–55%: the Lorentz force brakes the flow.', 'A Random Forest predicts the result with R² = 0.98 (RMSE 0.107).'],
    next: 'Under way: MHD mixed convection of an Al₂O₃–water nanofluid in corrugated channels under an inclined field, with machine learning prediction, and of an Ag–Ti₃C₂Tₓ hybrid nanofluid in a humped enclosure with obstacles.',
    related: ['jest-2026'],
  },
  {
    n: '02', id: 'c2', title: 'Flow and filtration in porous media', figure: 'filter',
    short: 'How nanoplastics travel through, and are caught by, polypropylene and PVDF porous filters.',
    detail: 'A coupled transient finite element model joins Darcy–Brinkman–Forchheimer flow, heat transfer and particle advection–diffusion with thermophoresis, to find what sets a filter’s efficiency: Reynolds number, porosity, particle volume fraction and thermal gradients. I also model flow in branched wellbores with a nonlinear Darcy–Forchheimer law.',
    findings: ['Predicted filtration efficiency reaches about 98%.', 'Slower flow (lower Re) retains more particles; faster flow brings breakthrough earlier.', 'Porosity near 0.6–0.7 gives the best retention.'],
    next: 'In preparation: transient Darcy–Forchheimer flow and local loss of permeability in branched multilateral well networks.',
    related: ['amse-2026'],
  },
  {
    n: '03', id: 'c3', title: 'Heat transfer enhancement', figure: 'tradeoff',
    short: 'How shaped walls and nanoparticles raise the rate of heat transfer, and at what cost.',
    detail: 'In a lid-driven cavity I heated the floor through a row of humps; in a shell-and-tube heat exchanger I compared Fe₃O₄ and Al₂O₃ nanofluids with three-dimensional conjugate heat transfer simulations. Both ask the same question: how to move more heat for less penalty.',
    findings: ['Humps on the heated wall raise the average Nu by up to 45% (17.84 vs 12.30 at Re = 100, Gr = 10⁵, Pr = 0.7).', 'Fe₃O₄ beats Al₂O₃ throughout: h = 306.95 vs 219.38 W/m²·K at φ = 20%, Re = 1000.', 'Up to 318% more heat transfer than water.'],
    next: 'Under review: SiO₂–water nanofluid in a wavy channel with inclined baffles, a Cu–water nanofluid channel whose performance is predicted by machine learning, and mixed convection in a Norman window cavity.',
    related: ['rineng-2025', 'icmere-2025'],
  },
]

// Captions of the figures beside the research themes
export const figures = {
  cavity: 'A cavity heated from its corrugated floor and cooled at the lid (Ra = 2 × 10⁵), solved live. Warm threads are coral, cool ones teal. Switch on a horizontal magnetic field (Ha = 50): the Lorentz force brakes vertical motion and the plumes die down.',
  filter: 'Particles carried through a porous filter by a Darcy flow, solved in your browser. A particle that touches a grain may stick (coral); the share that is caught is the filtration efficiency. Tap the figure to release more.',
  tradeoff: 'Schematic, not data. Nanoparticles and wall shapes raise heat transfer, but they also raise viscosity and pressure loss. The design question is where the trade-off is best.',
}

// Usama's name as it appears in author lists; it is set in bold.
export const me = 'U. I. Aziz'

// Published papers, numbered [1], [2]… in this order.
// `kind` is 'journal' or 'conf'. `details` groups appear when a paper is opened; `figures` are in public/figures/.
// `grid` and `validation` fill Table 1 in the Methods section.
export const papers = [
  {
    id: 'jest-2026', kind: 'journal', year: '2026', short: 'MHD in a corrugated cavity',
    title: 'Predictive modeling of magnetohydrodynamic heat transfer in hybrid nanofluid-filled corrugated cavities: Implications for energy storage thermal management',
    authors: ['U. I. Aziz', 'M. N. Islam', 'S. A. Paul', 'S. H. Snigdha', 'S. F. Ahmed'],
    venue: 'Journal of Energy Storage', where: 'vol. 179, article 123935',
    doi: '10.1016/j.est.2026.123935',
    metrics: ['Q1 · Energy Engineering', 'Impact factor 10.7'],
    summary: 'A hybrid CFD and machine learning study of magnetohydrodynamic natural convection in corrugated cavities filled with an Ag–TiO₂ hybrid nanofluid, for thermal management of energy storage. Cavity geometry and nanoparticle mix are tuned for heat transfer, and a Random Forest model predicts the thermal performance in a fraction of the time of a simulation.',
    details: {
      Tools: ['COMSOL Multiphysics', 'Python'],
      'Core methods': ['Galerkin finite element method', 'Steady MHD natural convection', 'Hybrid-nanofluid properties', 'RandomizedSearchCV and GridSearchCV'],
      'Key results': ['Raising Ra increases Nu by 65–80%', 'Raising Ha lowers Nu by 40–55%', 'Random Forest R² = 0.98, RMSE = 0.107'],
    },
    grid: '5 meshes, 12k–42k elements; 35k chosen (0.61% change)',
    validation: 'Ghasemi et al., within 0.5% at Ha = 0',
    figures: [
      { src: 'figures/jest-mesh.jpg', w: 1280, h: 582, cap: '(a) The mesh, refined along the corrugated wall; (b) grid independence of the average Nusselt number.' },
      { src: 'figures/jest-streamlines.jpg', w: 576, h: 744, cap: 'Streamlines for Ra = 10⁴, 10⁵ and 10⁶ (columns) and wall undulations λ = 0–3 (rows), at Ha = 15.' },
      { src: 'figures/jest-isotherms.jpg', w: 563, h: 727, cap: 'The matching isotherms: thermal mixing and temperature gradients grow with Ra.' },
    ],
  },
  {
    id: 'amse-2026', kind: 'journal', year: '2026', short: 'Porous filtration',
    title: 'Advanced Computational Techniques for CFD Analysis of Plastic Porous Media Filtration Efficiency',
    authors: ['R. Karmaker', 'U. I. Aziz'],
    venue: 'Advances in Materials Science and Engineering', where: 'Wiley, first published 27 September 2026',
    doi: '10.1155/amse/2131215',
    metrics: ['Q2', 'Open access'],
    summary: 'A multiphysics CFD framework for the transport and capture of nanoplastics in polypropylene (PP) and PVDF porous media, coupling Darcy–Brinkman–Forchheimer flow, heat transfer and particle transport with thermophoresis. Slower flow retains more particles, faster flow brings breakthrough earlier, and the predicted filtration efficiency reaches about 98%, in qualitative agreement with established theory and experiments.',
    details: {
      Tools: ['COMSOL Multiphysics', 'OriginLab'],
      'Core methods': ['Darcy–Brinkman–Forchheimer flow', 'Advection–diffusion with thermophoresis', 'Maxwell conductivity', 'Coupled transient FEM'],
      'Key results': ['Filtration efficiency of about 98%', 'Lower Re improves retention; higher flow rates bring earlier breakthrough', 'Porosity near 0.6–0.7 gives the best retention'],
    },
    grid: '5 quadrilateral meshes, 5k–80k elements; change fell to 0.1%',
    validation: 'Trends of Tien, Yao and Tufenkji',
    figures: [
      { src: 'figures/amse-mesh.jpg', w: 431, h: 451, cap: 'The mesh of the two-dimensional porous filtration domain.' },
      { src: 'figures/amse-grid.jpg', w: 417, h: 364, cap: 'Grid independence: filtration efficiency against the number of elements, from 5,000 to 80,000.' },
      { src: 'figures/amse-velocity.jpg', w: 579, h: 808, cap: 'Velocity contours at t = 0, 100, 200 and 500 s (rows) for four Reynolds numbers from Re = 100 (columns).' },
      { src: 'figures/amse-concentration.jpg', w: 557, h: 777, cap: 'Particle concentration at the same times and Reynolds numbers.' },
    ],
  },
  {
    id: 'icmere-2025', kind: 'conf', year: '2026', short: 'Shell-and-tube heat exchanger',
    title: 'Enhanced Thermal Performance of Shell-and-Tube Heat Exchangers Using Fe₃O₄ and Al₂O₃ Nanofluids: A CFD-Based Comparative Study',
    authors: ['A. Sakib', 'U. I. Aziz', 'M. S. K. Hridoy', 'F. Tanvir', 'S. Ray', 'M. N. Islam'],
    venue: 'Proceedings of ICMERE 2025, the 8th International Conference on Mechanical Engineering and Renewable Energy', where: 'SciEn Conference Series: Engineering, vol. 4, pp. 35–40',
    doi: '10.38032/scse.2026.4.24',
    metrics: [],
    summary: 'A three-dimensional CFD comparison of Fe₃O₄–water and Al₂O₃–water nanofluids in a shell-and-tube heat exchanger under laminar flow. Fe₃O₄ performs better throughout, with about 40% more heat transfer than Al₂O₃ under the same conditions and up to 318% more than water, which points to more compact, energy-efficient exchangers.',
    details: {
      Tools: ['ANSYS Fluent', 'Origin'],
      'Core methods': ['3D conjugate heat transfer', 'Laminar flow', 'Maxwell conductivity', 'Einstein viscosity'],
      'Key results': ['Fe₃O₄ outperformed Al₂O₃ throughout', 'h = 306.95 vs 219.38 W/m²·K at φ = 20%, Re = 1000 (about 40% higher)', 'Up to 318% more heat transfer than water'],
    },
    grid: '4 meshes; fine-to-finer change in Nu under 4%',
    validation: 'Within ±8% of Shah–London, Sieder–Tate and Najim et al.',
    figures: [
      { src: 'figures/icmere-mesh.jpg', w: 335, h: 335, cap: 'The three-dimensional mesh of the shell-and-tube heat exchanger.' },
      { src: 'figures/icmere-temperature.jpg', w: 433, h: 316, cap: 'Temperature contours for Al₂O₃–water nanofluid at φ = 5, 10 and 20% with Re = 200, 600 and 1000.' },
      { src: 'figures/icmere-profiles.jpg', w: 364, h: 243, cap: 'Inlet, centre, pipe-wall and outlet temperatures against Reynolds number.' },
    ],
  },
  {
    id: 'rineng-2025', kind: 'journal', year: '2025', short: 'Mixed convection, humped cavity',
    title: 'Numerical investigation of mixed convection heat transfer enhancement in a square cavity with a hump-shaped heated bottom wall',
    authors: ['M. N. Islam', 'U. I. Aziz', 'R. Karmaker', 'S. F. Ahmed'],
    venue: 'Results in Engineering', where: 'vol. 28, article 107410',
    doi: '10.1016/j.rineng.2025.107410',
    metrics: ['Q1 · Engineering, Multidisciplinary', 'Impact factor 9.8'],
    summary: 'Mixed convection in a lid-driven square cavity whose heated bottom wall carries a row of humps, solved with the Galerkin finite element method. The humps strengthen thermal mixing and raise the average Nusselt number by up to 45%, which is useful for electronics cooling, energy storage and HVAC.',
    details: {
      Tools: ['COMSOL Multiphysics'],
      'Core methods': ['Galerkin finite element method', 'Penalty formulation', 'Segregated solver', 'GMRES + ILU'],
      Parameters: ['Re 1–100', 'Gr 10³–10⁵', 'Pr 0.015–10'],
      'Key results': ['Humps raised the average Nu by up to 45%: 17.84 vs 12.30 at Re = 100, Gr = 10⁵, Pr = 0.7'],
    },
    grid: '6 meshes, 8.4k–54.9k elements; M5 (40,526) chosen (0.46% change)',
    validation: 'Trends of Basak et al.',
    figures: [
      { src: 'figures/rineng-mesh.jpg', w: 425, h: 310, cap: 'The mesh, refined around the humps of the heated bottom wall.' },
      { src: 'figures/rineng-grid.jpg', w: 337, h: 246, cap: 'Grid independence of the average Nusselt number.' },
      { src: 'figures/rineng-pr0015.jpg', w: 567, h: 746, cap: 'Stream function and temperature for Pr = 0.015 and Re = 10, at Gr = 10³, 10⁴ and 10⁵.' },
      { src: 'figures/rineng-pr07.jpg', w: 566, h: 744, cap: 'Stream function and temperature for Pr = 0.7 and Re = 10, at Gr = 10³, 10⁴ and 10⁵.' },
    ],
  },
  {
    id: 'nept-2024', kind: 'journal', year: '2024', short: 'Rainfall forecasting',
    title: 'Forecasting Precipitation Using a Markov Chain Model in the Coastal Region in Bangladesh',
    authors: ['A. M. Pranto', 'U. I. Aziz', 'L. C. Das', 'S. Ghosh', 'A. Islam'],
    venue: 'Nature Environment and Pollution Technology', where: 'vol. 23, no. 4, pp. 2201–2209',
    doi: '10.46488/NEPT.2024.v23i04.024',
    metrics: ['Q3 · Environmental Sciences', 'Impact factor 1.01', 'Open access'],
    summary: 'A four-state Markov chain model of annual rainfall in six coastal cities of Bangladesh, built from 1994–2023 records. It captures how rainfall moves between states, for water resource management, agricultural planning, disaster preparedness and climate adaptation.',
    details: {
      'Core methods': ['Four-state Markov chain model'],
      Data: ['Annual rainfall, 1994–2023, six coastal cities in Bangladesh'],
    },
    figures: [],
  },
]

// Conference talks, numbered after the papers
export const talks = [
  { title: 'CFD Analysis of Polypropylene Porous Medium with Plastic Materials', authors: ['U. I. Aziz', 'A. Paul', 'R. Karmaker'], event: 'ICMAAM-2024, Chittagong University of Engineering & Technology (CUET)', date: 'January 2025', year: '2025' },
  { title: 'Enhancement of Chip Cooling and CFD Approach', authors: ['U. I. Aziz', 'T. Islam', 'R. Karmaker'], event: '3rd International Mathematical Conference, University of Rajshahi', date: 'September 2024', year: '2024' },
  { title: 'A Computational Model for Diffusion in Biosensors', authors: ['M. N. Islam', 'U. I. Aziz', 'D. Biswas'], event: 'Sultan Ahmed Memorial Conference, University of Dhaka', date: 'July 2024', year: '2024' },
]

// Work in progress, grouped by stage, most advanced first. Each stage lists its items in `progress`.
export const stages = [
  ['review', 'Under review'],
  ['prep', 'In preparation'],
  ['active', 'Active research'],
]

export const progress = [
  {
    stage: 'review',
    title: 'Synergistic Thermohydraulic Enhancement of SiO₂–Water Nanofluid Flow in a Wavy-Bottom Corrugated Channel Using Optimally Inclined Baffles',
    authors: ['U. I. Aziz', 'F. F. Khan', 'M. S. K. Hridoy', 'M. N. Islam', 'S. F. Ahmed'],
    venue: 'International Communications in Heat and Mass Transfer', status: 'Under review · research paper · ICHMT-D-26-06805',
  },
  {
    stage: 'review',
    title: 'From CFD to Machine Learning: Predicting the Thermohydraulic Performance of Cu–Water Nanofluid in a Corrugated Baffled Channel',
    authors: ['U. I. Aziz', 'A. M. Tasin', 'M. Saha', 'M. S. Ahmmed', 'M. N. Islam', 'J. M. Ahammad', 'S. F. Ahmed'],
    venue: 'TSEP', status: 'With editor · TSEP-D-26-01823',
    focus: 'Turns transient thermal and flow fields from high-fidelity CFD into machine learning surrogate models for fast design optimisation.',
  },
  {
    stage: 'review',
    title: 'Thermal Efficiency of Mixed Convection in a Norman Window Cavity under Uniform and Non-Uniform Heating Conditions',
    authors: ['U. I. Aziz', 'M. N. Islam', 'R. Karmaker', 'S. F. Ahmed'],
    venue: 'The Canadian Journal of Chemical Engineering', status: 'Under review · research article · 8478670',
  },
  {
    stage: 'review',
    title: 'Advances in Osmotic Dehydration: A Comprehensive Review of Mechanistic Insights, Process Modeling, and Multi-Technology Integration for Sustainable Food Preservation',
    authors: ['R. Muhury', 'U. I. Aziz', 'F. Akter', 'U. K. Deb'],
    venue: 'International Journal of Food Science', status: 'Under review · review article · 9596713',
  },
  {
    stage: 'prep',
    title: 'Numerical Investigation of Transient Darcy–Forchheimer Flow and Localized Inertial Permeability Impairment in Branched Multilateral Well Networks',
    authors: ['S. Jahan', 'U. I. Aziz', 'M. J. Ahammad'],
    venue: 'Geofluids', status: 'Manuscript draft · 9206010',
  },
  {
    stage: 'active',
    title: 'Computational Analysis and Machine Learning Prediction of MHD Mixed Convection of Al₂O₃–H₂O Nanofluids in Corrugated Parallel Channels Under Inclined Magnetic Fields',
    authors: ['U. I. Aziz', 'M. N. Islam', 'M. S. Ahmmed', 'F. F. Khan', 'J. M. Ahammad', 'S. F. Ahmed'],
    status: 'Active research',
    focus: 'Numerical modelling of the coupled partial differential equations of multi-component MHD flow, combined with predictive AI.',
  },
  {
    stage: 'active',
    title: 'Heat Transfer Enhancement of MHD Mixed Convection in an Ag–Ti₃C₂Tₓ Hybrid Nanofluid within a Discrete Parallel-Humped Enclosure Equipped with Staggered Circular Ladder Obstacles',
    authors: ['U. I. Aziz', 'M. Saha', 'R. Muhury', 'M. J. Faye', 'S. F. Ahmed'],
    status: 'Active research',
  },
  {
    stage: 'active',
    title: 'Computational Modeling and Design Optimization of Data Center HVAC Cooling Architecture',
    authors: ['U. I. Aziz'],
    status: 'Independent project · paused',
    focus: 'Hot- and cold-aisle containment layouts and thermal recirculation, to cut the cooling energy of high-density data centres.',
    note: 'Theoretical modelling and boundary setup are complete; the full 3D CFD runs are paused until high-performance computing is available.',
  },
]

// The dimensionless numbers in the Methods section: symbol, name, meaning
export const nomenclature = [
  ['Ra', 'Rayleigh number', 'how strongly buoyancy drives a flow, against viscosity and heat diffusion'],
  ['Gr', 'Grashof number', 'buoyancy against viscosity; with Re, it says whether forced or free convection wins'],
  ['Re', 'Reynolds number', 'inertia against viscosity: how fast the flow is driven'],
  ['Pr', 'Prandtl number', 'momentum diffusivity over thermal diffusivity; about 6.2 for water'],
  ['Ha', 'Hartmann number', 'the magnetic (Lorentz) force against the viscous force'],
  ['Nu', 'Nusselt number', 'heat carried across a wall by convection, relative to conduction alone'],
  ['Da', 'Darcy number', 'the permeability of a porous medium, relative to the square of the domain size'],
  ['φ', 'Volume fraction', 'the share of the fluid’s volume taken up by nanoparticles'],
]

export const tools = {
  Software: ['COMSOL Multiphysics', 'ANSYS Fluent', 'MATLAB', 'OriginLab', 'SolidWorks', 'Fusion 360'],
  Programming: ['Python', 'C++', 'NumPy and Pandas', 'Machine learning libraries'],
  Methods: ['Computational fluid dynamics', 'Finite element method', 'Heat and mass transfer', 'Magnetohydrodynamics', 'Porous media modelling', 'Digital twin modelling', 'Machine learning', 'Markov chain modelling'],
  Certificates: ['CFD simulation through a centrifugal pump (Coursera, 2024)', 'Computational fluid mechanics: airflow around a spoiler (Coursera, 2024)', '+5 more on LinkedIn'],
}

// The thermometer timeline, newest first. `note` and `points` are optional.
export const timeline = [
  { when: '2026 – now', title: 'M.Sc., Applied Mathematics', org: 'University of Chittagong' },
  {
    when: 'Jan 2026 – now', title: 'Graduate Research Collaborator', org: 'Chittagong University of Engineering & Technology (CUET)',
    note: 'Supervisor: Prof. Ujjwal Kumar Deb, Department of Mathematics',
    points: ['A review of osmotic dehydration and multi-technology integration for sustainable food preservation: literature synthesis and thermophysical and process modelling. Under review.'],
  },
  {
    when: 'Oct 2025 – now', title: 'Research Assistant', org: 'University of Chittagong',
    note: 'Supervisor: Prof. M. Jalal Ahammad, Chair, Department of Mathematics',
    points: ['A digital twin (a virtual pipeline model) for methane leak detection in Bangladesh’s natural gas distribution network; manuscript in preparation.', 'CFD of flow in branched wellbores with a nonlinear Darcy–Forchheimer porous media model.'],
  },
  {
    when: 'Jul 2025 – Jun 2026', title: 'Research Assistant, CFD and porous media flow', org: 'University of Chittagong',
    note: 'Supervisor: Rajib Karmaker, Assistant Professor, Department of Mathematics',
    points: ['CFD of plastic porous media filtration, and numerical frameworks for fluid transport in porous structures. Published in Advances in Materials Science and Engineering (2026).'],
  },
  { when: '2022 – 2026', title: 'B.Sc. (Hons), Mathematics', org: 'University of Chittagong', note: 'CGPA 3.30 / 4.00' },
]

export const honours = [
  ['2026', '17th position in the admission test for the MS in Renewable Energy Technology (MRET), University of Dhaka'],
  ['2025', 'Bronze Medal, The Duke of Edinburgh’s Award'],
  ['2025', 'Participant, The University Physics Competition'],
  ['2023', '4th place nationally, KIBO JAXA Robotics Competition (STEMX Bangladesh)'],
  ['2017', '1st place (divisional), 25th NMST Science Quiz Competition'],
  ['2017', 'Talent Pool Scholarship, Junior School Certificate examination'],
]

export const memberships = [
  'Royal Aeronautical Society, student member (2026)',
  'American Institute of Aeronautics and Astronautics (AIAA), student member (2024)',
  'American Mathematical Society, student member (2024)',
  'American Physical Society, undergraduate member (2024)',
]

export const service = [
  'Chittagong University Math Club: Joint Secretary since Oct 2024; Finance and Office Secretary since Jun 2023',
  'Volunteer, Bangladesh Innovation Forum',
  'Private tutor',
]

// What a recruiter wants to know at a glance (shown above the contact buttons)
export const facts = [
  ['Looking for', 'A PhD in CFD and heat transfer: nanofluids, MHD, porous media, machine learning'],
  ['Start', 'Fall 2027'],
  ['Based in', 'Chattogram, Bangladesh'],
]

export const footer = 'Figures 1–3 are computed live in your browser. Figures in the paper list are reproduced from the published articles.'

// The pages of the site, in menu order. Each has a folder with an index.html (research/index.html…) and an
// entry in src/pages/. `blurb` and `meta` make up the contents list on the home page.
// Contact is not a page: the contact section closes every page, and the menu's Contact link jumps to it.
export const pages = [
  { id: 'research', n: 1, label: 'Research', blurb: 'Three lines of work on how heat and fluid move together: MHD convection in nanofluids, filtration in porous media, and heat transfer enhancement.', meta: 'Figs. 2–4, live' },
  { id: 'publications', n: 2, label: 'Publications', blurb: 'Published papers with their methods, results and figures; talks; and the manuscripts under review.', meta: `${papers.length} published · ${progress.filter((p) => p.stage === 'review').length} in review` },
  { id: 'methods', n: 3, label: 'Methods', blurb: 'The governing equations, the dimensionless numbers, and how each published simulation was checked.', meta: 'Eqs. 1–3 · Table 1' },
  { id: 'cv', n: 4, label: 'CV', blurb: 'Education and research positions with supervisors, honours, memberships, skills, and the CV as a PDF.', meta: '2022 – now' },
]
