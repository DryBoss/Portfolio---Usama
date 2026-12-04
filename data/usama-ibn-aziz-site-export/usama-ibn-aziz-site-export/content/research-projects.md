# Research & Projects page

> Rewritten: the one-paragraph summary under each paper and the project "focus" lines (original wording in `original-pages/research-projects.md` after running the download script). Titles, journals, metrics, DOIs, tools, methods, validation details, results, authors and manuscript IDs are as on the site.

Page title: **Usama Ibn Aziz - Research & Projects**

Page heading: **Research & Projects**

The five section headings below are copied as they appear on the site, including the spelling "Reaserch".

## Reaserch 1

Lead image: `research-1-image-1`

### Advanced Computational Techniques for CFD Analysis of Plastic Porous Media Filtration Efficiency

- Journal: Advances in Materials Science and Engineering (Wiley)
- Quartile: Q2
- Impact Factor: Not specified in the provided paper
- Status: Published (27 September 2026)
- DOI: https://doi.org/10.1155/amse/2131215
- Authors: Aziz, U. I., Islam, M. N., Karmaker, R. _Not shown in this block on the site; taken from the Manuscripts under Review list on the same page._

**Tools:** COMSOL Multiphysics, OriginLab

**Core methods**

- Darcy–Brinkman–Forchheimer flow
- Advection–diffusion with thermophoresis
- Maxwell conductivity
- Coupled transient FEM

**Grid and validation**

- 5 quadrilateral meshes, 5k–80k elements
- Change fell to 0.1%
- Trend validation against Tien, Yao and Tufenkji

**Key result**

- Filtration efficiency of approximately 98%
- Lower Reynolds numbers improve particle retention; higher flow rates cause earlier breakthrough
- Porosity near 0.6–0.7 gave the best retention

**Summary:** Simulates how nanoplastics are filtered by polypropylene (PP) and PVDF porous media. Slower flow (lower Re) improves retention, while higher flow rates bring breakthrough earlier; predicted efficiency is about 98%.

Figures: `research-1-image-2`, `research-1-image-3`, `research-1-image-4`, `research-1-image-5`

> **Check:** The DOI returned an error when checked on 2026-12-04 (the other four resolved), and the same paper is also listed under Manuscripts under Review (ID 2131215).

## Reaserch 2

Lead image: `research-2-image-1`

### Predictive modelling of magnetohydrodynamic heat transfer in hybrid nanofluid-filled corrugated cavities: Implications for energy storage thermal management

- Journal: Journal of Energy Storage (Elsevier)
- Quartile: Q1 (Energy Engineering)
- Impact Factor: 10.7
- Status: Published (2026)
- DOI: https://doi.org/10.1016/j.est.2026.123935

**Tools:** COMSOL Multiphysics, Python

**Core methods**

- Galerkin FEM
- Steady MHD natural convection
- Hybrid-nanofluid properties
- RandomizedSearchCV and GridSearchCV

**Grid and validation**

- 5 meshes, 12k–42k elements
- 35k selected (0.61% change)
- Matches Ghasemi et al. within 0.5% at Ha = 0

**Key result**

- Raising Ra increases Nu by 65–80%
- Raising Ha lowers Nu by 40–55%
- Random Forest R² = 0.98, RMSE = 0.107

**Summary:** Pairs CFD with machine learning to study MHD natural convection in corrugated cavities filled with Ag–TiO₂ hybrid nanofluid. A Random Forest model predicts thermal performance (R² about 0.97 in the summary text; 0.98 in the key results).

Figures: `research-2-image-2`, `research-2-image-3`, `research-2-image-4`

> **Check:** DOI resolves to the publisher (checked 2026-12-04).

## Reaserch 3

Lead image: `research-3-image-1`

### Numerical investigation of mixed convection heat transfer enhancement in a square cavity with a hump-shaped heated bottom wall

- Journal: Results in Engineering (Elsevier)
- Quartile: Q1 (Engineering, Multidisciplinary)
- Impact Factor: 9.8
- Status: Published (2025)
- DOI: https://doi.org/10.1016/j.rineng.2025.107410

**Tools:** COMSOL Multiphysics

**Core methods**

- Galerkin finite element method
- Penalty formulation
- Segregated solver
- GMRES + ILU
- Re 1–100
- Gr 10³–10⁵
- Pr 0.015–10

**Grid and validation**

- 6 meshes, 8.4k–54.9k elements
- M5 (40,526 elements) used
- 0.46% change
- Trends match Basak et al.

**Key result**

- Hump raised average Nu by up to 45% (17.84 vs 12.30 at Re = 100, Gr = 10⁵, Pr = 0.7)

**Summary:** A hump on the heated bottom wall of a lid-driven square cavity raises the average Nusselt number by up to 45% (17.84 vs 12.30 at Re = 100, Gr = 10⁵, Pr = 0.7).

Figures: `research-3-image-2`, `research-3-image-3`, `research-3-image-4`, `research-3-image-5`

> **Check:** DOI resolves to the publisher (checked 2026-12-04).

## Reaserch 4

Lead image: `research-4-image-1`

### Enhanced Thermal Performance of Shell-and-Tube Heat Exchangers Using Fe₃O₄ and Al₂O₃ Nanofluids: A CFD-Based Comparative Study

- Conference: ICMERE 2025, Proceedings of the 8th International Conference on Mechanical Engineering and Renewable Energy
- Proceedings: SciEn Conference Series: Engineering
- Volume: 4 (2026), pp. 35–40
- Publisher: SciEn Publishing Group
- Status: Published (Conference Paper)
- DOI: https://doi.org/10.38032/scse.2026.4.24
- Authors: Asaduzzaman Sakib, Usama Ibn Aziz, Md. Samin Khan Hridoy, Fahim Tanvir, Swagoto Ray, Mohammad Nahidul Islam. _Not shown in this block on the site; taken from the publisher's article page, https://scienpg.com/scs/index.php/engineering/article/view/scse.2026.4.24, which also gives the publication date._

**Tools:** ANSYS Fluent, Origin

**Core methods**

- 3D conjugate heat transfer
- Laminar flow
- Maxwell conductivity
- Einstein viscosity

**Grid and validation**

- 4 meshes; fine mesh chosen
- Fine-to-finer Nu difference under 4%
- Within ±8% of Shah–London, Sieder–Tate and Najim et al.

**Key result**

- Fe₃O₄ outperformed Al₂O₃ throughout
- h = 306.95 vs 219.38 W/m²·K at φ = 20%, Re = 1000 (about 40% higher)
- Up to 318% higher heat transfer than water

**Summary:** Compares Fe₃O₄ and Al₂O₃ nanofluids in a shell-and-tube heat exchanger under laminar flow. Fe₃O₄ performs better throughout, with a heat transfer coefficient about 40% higher at φ = 20%, Re = 1000 (306.95 vs 219.38 W/m²·K) and up to 318% more heat transfer than water.

Figures: `research-4-image-2`, `research-4-image-3`, `research-4-image-4`

> **Check:** DOI resolves to the publisher (checked 2026-12-04). Not listed on the Resume page.

## Reaserch 5

Lead image: `research-5-image-1`

### Forecasting Precipitation Using a Markov Chain Model in the Coastal Region in Bangladesh

- Journal: Nature Environment and Pollution Technology (EM International)
- Quartile: Q3 (Environmental Sciences)
- Impact Factor: 1.01
- Status: Published (2024)
- DOI: https://doi.org/10.46488/NEPT.2024.v23i04.024
- Authors: Al Mamun Pranto, Usama Ibn Aziz, Lipon Chandra Das, Sanjib Ghosh, Anisul Islam. _Not shown in this block on the site; taken from DOAJ-based library records (AGRIS, Northumbria research portal), which also give the volume, issue and pages._

**Core methods**

- Four-state Markov chain model

**Data:** Annual rainfall, 1994–2023, six coastal cities in Bangladesh

**Summary:** A four-state Markov chain model forecasts annual precipitation for six coastal cities in Bangladesh from 1994–2023 rainfall data.

> **Check:** Library records give the publisher as Technoscience Publications; the site says EM International.

## Ongoing Projects

### Manuscripts under Review

1. Muhury, R., Aziz, U. I., Akter, F., Deb, U. K. **Advances in Osmotic Dehydration: A Comprehensive Review of Mechanistic Insights, Process Modeling, and Multi-Technology Integration for Sustainable Food Preservation**. _International Journal of Food Science_. Under Review (Review Article; Manuscript ID: 9596713).
2. Aziz, U. I., Islam, M. N., Karmaker, R. **Advanced Computational Techniques for CFD Analysis of Plastic Porous Media Filtration Efficiency**. _Advances in Materials Science and Engineering_. Under Review (Research Article; Manuscript ID: 2131215).
   > **Check:** Same paper as Reaserch 1, which the site marks as published.
3. Aziz, U. I., Islam, M. N., Karmaker, R., Ahmed, S. F. **Thermal Efficiency of Mixed Convection in a Norman Window Cavity under Uniform and Non-Uniform Heating Conditions**. _The Canadian Journal of Chemical Engineering_. Under Review (Research Article; Manuscript ID: 8478670).
4. Aziz, U. I., Khan, F. F., Hridoy, M. S. K., Islam, M. N., Ahmed, S. F. **Synergistic Thermohydraulic Enhancement of SiO₂–Water Nanofluid Flow in a Wavy-Bottom Corrugated Channel Using Optimally Inclined Baffles**. _International Communications in Heat and Mass Transfer_. Under Review (Research Paper; Manuscript ID: ICHMT-D-26-06805).

### Ongoing Projects

#### Project 1: Machine Learning & CFD Integration for Thermal Enhancement

- Authors: Aziz, U. I., Tasin, A. M., Saha, M., Ahmmed, M. S., Islam, M. N., Ahammad, J. M., Ahmed, S. F.
- Title: Heat Transfer Enhancement in a Rectangular Channel with Square-Shaped Humps and Inclined Rectangular Baffles Using Cu–Water Nanofluid and Machine Learning Prediction
- Status: Manuscript in Preparation / Under Review (TSEP)
- Focus: Turning transient thermal and flow data from high-fidelity CFD into machine learning surrogate models for faster design optimisation.

#### Project 2: Advanced MHD Convection and AI Modeling

- Authors: Aziz, U. I., Islam, M. N., Ahmmed, M. S., Khan, F. F., Ahammad, J. M., Ahmed, S. F.
- Title: Computational Analysis and Machine Learning Prediction of MHD Mixed Convection of Al₂O₃–H₂O Nanofluids in Corrugated Parallel Channels Under Inclined Magnetic Fields
- Status: Active Research Phase
- Focus: Numerical modelling of coupled PDEs for multi-component MHD flows, combined with predictive AI.

#### Project 3: Thermal Systems & HVAC Optimization (Independent Initiative)

- Lead: Aziz, U. I.
- Title: Computational Modeling and Design Optimization of Data Center HVAC Cooling Architecture
- Status: Numerical Computation Suspended (Theoretical Modeling & Boundary Setup Completed)
- Focus: Hot/cold aisle containment layouts and thermal recirculation, aiming to cut cooling energy in high-density data centres.
- Note: Full 3D high-density CFD runs are paused because local HPC hardware is limited.

## Contact (shown at the bottom of every page)

- Email shown: usamaibnaziz@email.com
  - **Check:** the link behind it goes to `email@email.com`, a placeholder. Confirm the real address.
- Phone: +8801868401778
- LinkedIn (icon `icon-linkedin`): https://www.linkedin.com/in/usama-ibn-aziz-66b546278/
