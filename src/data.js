// All the content of the site lives here. Edit the text, then save: no other file needs to change.
// Links left as '' are hidden on the page until you fill them in.
// In titles, *word* is set in italics.

export const name = 'Usama Ibn Aziz'

// TODO: add Usama's email. While it is empty, the contact section points to LinkedIn instead.
export const email = ''

export const linkedin = 'https://www.linkedin.com/in/usama-ibn-aziz-66b546278/'

// The landing section. Heat rises from the name: it is a live simulation (Fig. 1).
export const hero = {
  eyebrow: 'PhD applicant · Fall 2027',
  lead: 'I use computational fluid dynamics to study how heat moves through fluids: nanofluids, magnetic fields and porous media.',
  meta: 'M.Sc. Applied Mathematics, University of Chittagong',
  caption: 'Natural convection rising from a heated name (Ra = 1.5 × 10⁵, Pr = 6.2), solved live in your browser.',
  hint: { mouse: 'Move the cursor to stir; click to add heat.', touch: 'Tap to add heat.' },
}

// Set like the abstract of a paper, just below the landing section
export const abstract = {
  text: 'I am an applied mathematician at the University of Chittagong, where I completed a B.Sc. (Hons) in Mathematics and am now studying for an M.Sc. in Applied Mathematics. I use computational fluid dynamics to study how heat moves through fluids: magnetohydrodynamic convection of hybrid nanofluids in corrugated cavities, flow and particle capture in porous filters, and ways to move more heat with less penalty. My simulations use the finite element method in COMSOL Multiphysics, and the work has appeared in the Journal of Energy Storage, Results in Engineering and Advances in Materials Science and Engineering. I am looking for a PhD position starting in Fall 2027.',
  keywords: ['computational fluid dynamics', 'heat transfer', 'hybrid nanofluids', 'magnetohydrodynamics', 'porous media', 'natural and mixed convection'],
  // a paper's history line, read as a career: started university, started the M.Sc., the PhD to come
  history: [['Received', '2022'], ['Revised', '2026'], ['Accepted', 'your lab, Fall 2027?']],
}

export const links = [
  ['research', 'Research'],
  ['papers', 'Papers'],
  ['methods', 'Methods'],
  ['background', 'Background'],
  ['contact', 'Contact'],
]

// Section headings: the small label, the big title and the line beside it
export const sections = {
  research: { kicker: 'Research', title: 'Three questions about how *heat* moves', lead: 'Three connected questions about how heat and fluid move together, each with a figure. Figures 2 and 3 are computed live as you read.' },
  papers: { kicker: 'Papers', title: 'Published *work*', lead: 'Journal papers, newest first.' },
  methods: { kicker: 'Methods', title: 'Equations, numbers and *tools*', lead: 'The model behind the live figures, the numbers it depends on, and the tools behind my simulations.' },
  background: { kicker: 'Background', title: 'A thermal *history*', lead: 'Education, recognition and service.' },
  contact: { kicker: 'Contact · PhD applications 2027', title: 'Let’s talk about *heat* and *flow*.' },
}

// Research themes. `figure` picks the picture beside each one: 'cavity', 'filter' or 'tradeoff'.
export const cards = [
  {
    n: '01', id: 'c1', title: 'MHD convection in nanofluids', figure: 'cavity',
    short: 'How a magnetic field changes heat transfer in hybrid-nanofluid-filled cavities with corrugated walls.',
    detail: 'I model magnetohydrodynamic natural and mixed convection of hybrid nanofluids in corrugated enclosures, and build predictive models of the heat transfer rate for thermal management in energy storage.',
    questions: ['How do the field strength and the wall corrugation together change the Nusselt number?', 'Can a predictive model replace a full sweep of simulations when designing a storage unit?'],
    related: 'Journal of Energy Storage (2026)',
  },
  {
    n: '02', id: 'c2', title: 'Flow through porous media', figure: 'filter',
    short: 'CFD of flow and particle capture in plastic porous filters, and what sets their filtration efficiency.',
    detail: 'I use computational fluid dynamics to study how the structure of a porous medium sets the pressure drop and the filtration efficiency of plastic filters.',
    questions: ['Which pore-scale parameters control the trade-off between pressure drop and capture?', 'How far can a simplified porous model be trusted against a resolved one?'],
    related: 'Advances in Materials Science and Engineering (2026)',
  },
  {
    n: '03', id: 'c3', title: 'Heat transfer enhancement', figure: 'tradeoff',
    short: 'Numerical studies of how nanoparticles, geometry and boundary conditions raise the rate of heat transfer.',
    detail: 'Across my projects the common question is how to move more heat with less penalty, studied with finite-element simulations in COMSOL Multiphysics.',
    questions: ['When does adding nanoparticles pay for the extra viscosity?', 'Which geometric changes give the largest gain for the least pressure loss?'],
    related: 'Results in Engineering (2025)',
  },
]

// Captions of the figures beside the research themes
export const figures = {
  cavity: 'A cavity heated from its corrugated floor and cooled at the lid (Ra = 2 × 10⁵), solved live. Warm threads are coral, cool ones teal. Switch on a horizontal magnetic field (Ha = 50): the Lorentz force brakes vertical motion and the plumes die down.',
  filter: 'Particles carried through a porous filter by a Darcy flow, solved in your browser. A particle that touches a grain may stick (coral); the share that is caught is the filtration efficiency. Tap the figure to release more.',
  tradeoff: 'Schematic, not data. Nanoparticles and wall shapes raise heat transfer, but they also raise viscosity and pressure loss. The design question is where the trade-off is best.',
}

export const filters = [
  ['all', 'All'],
  ['journal', 'Journal'],
  ['conf', 'Conference'],
  ['prep', 'In preparation'],
]

// LinkedIn lists 5 publications; these 3 are the ones visible on the profile.
// TODO: add the remaining 2, the full title of the Results in Engineering paper, co-authors and DOI links.
// Each paper can have links: [['PDF', 'https://…'], ['DOI', 'https://doi.org/…']]
export const papers = [
  {
    kind: 'journal', year: '2026',
    title: 'Advanced computational techniques for CFD analysis of plastic porous media filtration efficiency',
    meta: 'Usama Ibn Aziz et al. · Advances in Materials Science and Engineering (Wiley)',
    text: 'A computational fluid dynamics study of flow through plastic porous media and of the factors that control filtration efficiency.',
    links: [],
  },
  {
    kind: 'journal', year: '2026',
    title: 'Predictive modeling of magnetohydrodynamic heat transfer in hybrid nanofluid-filled corrugated cavities: Implications for energy storage thermal management',
    meta: 'Usama Ibn Aziz et al. · Journal of Energy Storage (Elsevier)',
    text: 'Magnetohydrodynamic convection of a hybrid nanofluid in corrugated cavities, with a predictive model of the heat transfer for thermal management of energy storage systems.',
    links: [],
  },
  {
    kind: 'journal', year: '2025',
    title: 'Numerical investigation of heat transfer (full title to add)',
    meta: 'Usama Ibn Aziz et al. · Results in Engineering (Elsevier), article 107410',
    text: 'A numerical heat transfer study published in Results in Engineering, available online 22 September 2025.',
    links: [],
  },
]

// The dimensionless numbers in the Methods section: symbol, name, meaning
export const nomenclature = [
  ['Ra', 'Rayleigh number', 'how strongly buoyancy drives a flow, against viscosity and heat diffusion'],
  ['Pr', 'Prandtl number', 'momentum diffusivity over thermal diffusivity; about 6.2 for water'],
  ['Ha', 'Hartmann number', 'the magnetic (Lorentz) force against the viscous force'],
  ['Nu', 'Nusselt number', 'heat carried across a wall by convection, relative to conduction alone'],
  ['Da', 'Darcy number', 'the permeability of a porous medium, relative to the square of the domain size'],
  ['φ', 'Volume fraction', 'the share of the fluid’s volume taken up by nanoparticles'],
]

export const tools = {
  Simulation: ['COMSOL Multiphysics', 'Computational fluid dynamics', 'Finite element method', 'Aerodynamics'],
  Physics: ['Heat transfer', 'Hybrid nanofluids', 'Magnetohydrodynamics', 'Porous media flow', 'Natural and mixed convection'],
  Certificates: ['CFD simulation through a centrifugal pump (Coursera, 2024)', 'Computational fluid mechanics: airflow around a spoiler (Coursera, 2024)', '+5 more on LinkedIn'],
}

export const timeline = [
  ['2026 – now', 'MSc, Applied Mathematics, University of Chittagong.'],
  ['2022 – 2026', 'BSc (Hons), Mathematics, University of Chittagong. Research in CFD, porous media and nanofluids. Private tutor.'],
  ['2026', '17th position in the admission test for the MS in Renewable Energy Technology (MRET), University of Dhaka.'],
  ['2023 – now', 'Chittagong University Math Club (CUMC): Joint Secretary since Oct 2024, Finance and Office Secretary since Jun 2023.'],
  ['Societies', 'Student member of the Royal Aeronautical Society (2026), AIAA (2024) and the American Mathematical Society (2024); undergraduate member of the American Physical Society (2024).'],
  ['Volunteering', 'Volunteer, Bangladesh Innovation Forum.'],
]

// TODO: fill in the hrefs. Entries with an empty href are hidden.
export const contactLinks = [
  { icon: 'linkedin', label: 'LinkedIn', href: linkedin },
  { icon: 'file', label: 'CV (PDF)', href: '' },
  { icon: 'book', label: 'Google Scholar', href: '' },
  { icon: 'id', label: 'ORCID', href: '' },
  { icon: 'book', label: 'ResearchGate', href: '' },
]

// What a recruiter wants to know at a glance (shown above the contact buttons)
export const facts = [
  ['Looking for', 'PhD in CFD and heat transfer: nanofluids, MHD, porous media'],
  ['Start', 'Fall 2027'],
  ['Based in', 'Chattogram, Bangladesh'],
]

export const footer = 'Figures 1–3 are computed live in your browser.'
