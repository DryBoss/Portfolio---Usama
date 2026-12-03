// All the content of the site lives here. Edit the text, then save: no other file needs to change.
// Links left as '' are hidden on the page until you fill them in.

export const name = 'Usama Ibn Aziz'

// TODO: add Usama's email. While it is empty, the contact section points to LinkedIn instead.
export const email = ''

export const linkedin = 'https://www.linkedin.com/in/usama-ibn-aziz-66b546278/'

// The landing section
export const hero = {
  eyebrow: 'PhD applicant · Fall 2027',
  lead: 'I use computational fluid dynamics to study how heat moves through fluids: nanofluids, magnetic fields and porous media.',
  meta: 'M.Sc. Applied Mathematics, University of Chittagong',
}

export const links = [
  ['research', 'Research'],
  ['papers', 'Papers'],
  ['methods', 'Methods'],
  ['background', 'Background'],
  ['contact', 'Contact'],
]

export const cards = [
  {
    n: '01', id: 'c1', title: 'MHD convection in nanofluids',
    short: 'How a magnetic field changes heat transfer in hybrid-nanofluid-filled cavities with corrugated walls.',
    detail: 'I model magnetohydrodynamic natural and mixed convection of hybrid nanofluids in corrugated enclosures, and build predictive models of the heat transfer rate for thermal management in energy storage.',
    questions: ['How do the field strength and the wall corrugation together change the Nusselt number?', 'Can a predictive model replace a full sweep of simulations when designing a storage unit?'],
    related: 'Journal of Energy Storage (2026)',
  },
  {
    n: '02', id: 'c2', title: 'Flow through porous media',
    short: 'CFD of flow and particle capture in plastic porous filters, and what sets their filtration efficiency.',
    detail: 'I use computational fluid dynamics to study how the structure of a porous medium sets the pressure drop and the filtration efficiency of plastic filters.',
    questions: ['Which pore-scale parameters control the trade-off between pressure drop and capture?', 'How far can a simplified porous model be trusted against a resolved one?'],
    related: 'Advances in Materials Science and Engineering (2026)',
  },
  {
    n: '03', id: 'c3', title: 'Heat transfer enhancement',
    short: 'Numerical studies of how nanoparticles, geometry and boundary conditions raise the rate of heat transfer.',
    detail: 'Across my projects the common question is how to move more heat with less penalty, studied with finite-element simulations in COMSOL Multiphysics.',
    questions: ['When does adding nanoparticles pay for the extra viscosity?', 'Which geometric changes give the largest gain for the least pressure loss?'],
    related: 'Results in Engineering (2025)',
  },
]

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
