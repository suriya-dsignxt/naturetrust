(function () {
  'use strict';

  var galleryData = {
  "Women Health": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Health-Aiman-College-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Health-Meet-in-Rajindram.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Health-Community-Organisation-by-DSW-BDU-Trichy-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Quiz-at-Saradha-College-Karur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Pink-October-Program-Kulithalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Orientation-Organised-by-MSW-BDU-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Genreal-Health-Orientation-at-Anugraha-Institute-for-Social-Sciences-Dindigul.jpg"
  ],
  "Women Empowerment": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Empowerment-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Empowerment-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Empowerment-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Women-Child-Rights-Protection-Rally.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Capacity-Building.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Capacity-Building-Program.jpg"
  ],
  "Vallalar Annadhanam": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-10.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-9.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-7.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-8.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Vallalar-Annadhanam-1.jpg"
  ],
  "Skill Development Program": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Tailoring-Training-Kulithalai_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Tailoring-Training-Kulithalai_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-18.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-17.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-16.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-15.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-14.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-13.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-12.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-11.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-10.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-9.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-8.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-7.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Skill-Development-Program-at-Karaikuddi_-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanoitary-Napkin-Stitching-Community-Organization-Organaised-By-Holy-Cross-College-Trichy_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanoitary-Napkin-Stitching-Community-Organization-Organaised-By-Holy-Cross-College-Trichy_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Making-Program_3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Making-Program_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Making-Program_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Napkin-Making-Training.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Hand-Embroidery-Trainig_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Hand-Embroidery-Trainig_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Fine-Arts-Camp-for-Children-at-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Cloth-Sanitary-Napkin-Manufacturing-Training.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Cloth-Sanitary-Napkin-Manufacturing-Training-for-Special-Children-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Cloth-Sanitary-Napkin-Manufacturing-Training-for-Special-Children-1.jpg"
  ],
  "Shamdasani Foundation": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Trampolin-Distribution.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/School-Table-Chair-Play-Materials.jpeg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Distribution-to-PwDs_-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Distribution-to-PwDs_-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Distribution-to-PwDs_-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Sanitary-Pads-Distribution-to-PwDs_-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Door-Mat-Loom-Distribution2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Door-Mat-Loom-Distribution1.jpg"
  ],
  "Pwds Program": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/SHIEPSNS-Day-Care-Brochure-Distribution_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/SHIEPSNS-Day-Care-Brochure-Distribution_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Play-Materials-Distribution-at-Spastics-Centre-Musiri.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Mask-Play-Priyadharshini-Special-School-Katpadi.jpeg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Orientation-Program-at-CDAP-Bharathidhasan-University-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Orientation-among-Children-with-Disabilites-and-their-Parents-at-EIC-Spical-School-Woraiyur-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Education-Support-to-Rosa-Mystica-Special-School.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Braille-Donated-to-Rosa-Mystica-Special-School-Kulithalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Day-2022.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/AFO-Hand-Splint-Distribution.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Autism-Awareness-Day-2023-at-Kulithalai-7.jpg"
  ],
  "Parents Counselling": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Child-Rearing-Up-Program-at-Natru-Trust-Office-Thanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Parents-Motivation-at-Spastics-Society-Musiri-Centre.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Parents-Motivation-Program-at-Mother-Special-School-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Parents-Motivational-Program-at-Priyadharshini-Special-School-Katpadi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Parents-Motivational-Program-at-Priyadharshini-Special-School-Katpadi_2.jpg"
  ],
  "News Paper Publications": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-7.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-1.jpeg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-2.jpeg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-8.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-9.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/News-Paper-Publications-10.jpg"
  ],
  "Menstrual Hygiene": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Awareness-at-Tamilkkadu-Voluntary-Organisation-Thozhudhur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-at-CPC-College-Mannachanallur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Aavadi-School-Chennai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Karpagam-College-Coimbatore.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Karpagam-College-Kovai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Siddharth-School-Thanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Umayal.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Awareness-at-Umayal-College-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Group-Discussion-at-Tamilkkadu-Voluntary-Organisation-Thozhudhur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Workshop-NSS-Camp-at-Srimad-Andavan-College-Trichy1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Workshop-Aamur-Musiri-Community-Organizaton-Program-by-MSW-Students-Cauvery-College-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Alagappa-University-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-at-Aavadi-Chennai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Dominic-School-Kulithalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managment-Umayal-Ramanathan-Clg-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Managmentat-Umayal-Ramanathan-College-Karaikudi.jpg"
  ],
  "Environment Program": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Cloth-bag-Awareness.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Community-Organization-Program-at-Cauvery-College-Pachamalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Distrubution-of-paper-pouches-to-provision-shops.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Flreless-Cooking-Womens-Day-2023-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/General-Health-at-SACAS-NSS-Camp-Samayapuram.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Mime-Show.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/NSS-Camp-at-SAACS-College-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Nutritious-Navarathri-at-PUMS-Thaneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Organic-Farming-Training.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Save-Environment-Program.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Tree-Plantation.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Village-Visit-e1772212441291.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Womens-Day-2021.jpg"
  ],
  "Elders Program": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Dress-Support-for-Elders_-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Dress-Support-for-Elders_-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Dress-Support-for-Elders_-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Dress-Support-for-Elders_-4.jpg"
  ],
  "Drama Therapy": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-among-B.Ed-Students-at-TKA-B.Ed-College-Kundrakkudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Asha-Deepam-School-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Asha-Deepam-Spl.-School-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Katpadi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Mother-School-Karaikudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Nirmal-Special-School-Amaravathi-Puthur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Priyadharshini-School-Katpadi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-Spastics-Society-Trichy.jpeg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-TKA-B.Ed-College-Kundrakkudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-TKK-Adigalar-B.Ed-Clg-Kundrakudi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-at-TKK-Adigalar-B.Ed-Clg-Kundrakudi-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-Intro-Spastics-Trichy.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Drama-Therapy-Play-at-Nirmal-Spl.-School-Amaravathi-Puthur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Training-at-Thai-School-Trichy.jpg"
  ],
  "Children Education": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Art-Craft-Workshop-for-Children-at-Thanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Childran-Education-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Childran-Education-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Childran-Education-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Childran-Education-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/General-Quiz-Saradha-Womens-College-Karur.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/General-Quiz-2021.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/General-Quiz-2022.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/General-Quiz-2022_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Awareness-at-Dominic-School-Kulithalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Awareness-at-PUMS-Thanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Awareness-at-PUMS-Thanneerpalli.2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Health-Education-Gunaseelam-School.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Healthy-life-is-Wealthy-life-at-PUMS-Thanneerpalli.2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Healthy-Life-Wealthy-Life-at-PUMS-Poyyamani.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Menstrual-Hygiene-Awareness-at-Dominic-School-Kulithalai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2023-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2023-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2023-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2023-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2023-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2024-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2024-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2024-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-4.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-5.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-6.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-7.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-8.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-9.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-10.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-11.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-12.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/National-Science-Day-2025-13.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Plastic-Awareness-at-Nature-Trust-Office-Tahanneerpalli-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Plastic-Awareness-at-Nature-Trust-Office-Tahanneerpalli-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Quiz-Program-at-Andavan-College-Trichy_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Quiz-Program-at-Andavan-College-Trichy_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Story-Teling-PUMS-Avadi-Chennai.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Story-Telling-at-Library-Thanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Stroy-Telling-at-Nature-Trust-Office-Tahanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Thread-Art-Training-for-Children-at-Nature-Trust-Office-Tahanneerpalli.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/World-Ozone-Day-2022-at-PUMS-Tahanneerpalli.jpg"
  ],
  "Bio Enzyme Liquid Manufacturing": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Bio-Enzyme-Liquid-Preparing-Method-1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Bio-Enzyme-Liquid-Preparing-Method-2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Bio-Enzyme-Liquid-Preparing-Method-3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Bio-Enzyme-Liquid-Preparing-Method-4.jpg"
  ],
  "Awards": [
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Won-Second-Prize-in-Cauvery-Kitchen-\u2013-Fireless-Cooking-Contest-in-2025.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/WOMEN-OF-INSPIRATIONaward-2022-received-from-Dindigul-District-Human-Resource-Forum-DDHRF-Dindigul_3.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/WOMEN-OF-INSPIRATIONaward-2022-received-from-Dindigul-District-Human-Resource-Forum-DDHRF-Dindigul_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/WOMEN-OF-INSPIRATIONaward-2022-received-from-Dindigul-District-Human-Resource-Forum-DDHRF-Dindigul_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Received-THANGAMAHAL-award-from-Agnichchiragugal-organization-in-2025.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/BEST-SOCIAL-WORK-PRACTITIONERAward-2025-given-by-Dept.-of-Social-Work-Bharathidasan-University_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/BEST-SOCIAL-WORK-PRACTITIONERAward-2025-given-by-Dept.-of-Social-Work-Bharathidasan-University_1.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Awarded-for-Mentoring-a-Session-in-Human-Resource-Tamil-Conference-HRTCOrganised-by-HRTC-Forum-at-Tenkasi.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Awarded-for-her-Eminence-in-the-field-of-Drama-Therapy-by-AkhilaBharathaPadmashali-Engineers-VibhagSangham-in-2020.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Awarded-as-BEST-SOUL-by-Nistai-organization-lead-by-Healer-Baskar-Coimbatore.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Awarded-as-SEVAI-CHEMMAL-by-PasumaiVaasal-Foundation-in-2021.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Singappen-Award-received-by-the-Managing-Trustee-from-Center-for-Womens-Studies-Cauvery-College-in-the-event-of-Womens-Day-2025-Trichy_2.jpg",
    "https://naturetrust.org.in/wp-content/uploads/2025/12/Singappen-Award-received-by-the-Managing-Trustee-from-Center-for-Womens-Studies-Cauvery-College-in-the-event-of-Womens-Day-2025-Trichy_1.jpg"
  ]
};

  // Cache DOM elements
  var filterContainer = document.getElementById("gallery-filters");
  var gridContainer = document.getElementById("dynamic-gallery-grid");
  var paginationContainer = document.getElementById("gallery-pagination");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-image");
  var lightboxClose = document.getElementById("lightbox-close");
  var lightboxPrev = document.getElementById("lightbox-prev");
  var lightboxNext = document.getElementById("lightbox-next");
  var lightboxCaption = document.getElementById("lightbox-caption");

  var ITEMS_PER_PAGE = 16;
  var currentPage = 1;
  var activeCategory = "all";
  var allGalleryItems = []; // List of { url, category } objects
  var currentFilteredItems = []; // Filtered list of { url, category } objects
  var currentActiveIndex = 0; // Lightbox pointer

  // Initialize Gallery
  function init() {
    if (!gridContainer || !filterContainer) return;
    
    populateAllItems();
    renderFilters();
    updateFilteredItems();
    renderGrid();
    setupLightbox();
  }

  // Populate list of all items from dataset
  function populateAllItems() {
    allGalleryItems = [];
    for (var cat in galleryData) {
      if (galleryData.hasOwnProperty(cat)) {
        var images = galleryData[cat];
        images.forEach(function (imgUrl) {
          allGalleryItems.push({
            url: imgUrl,
            category: cat
          });
        });
      }
    }
  }

  // Render Category Filter Chips
  function renderFilters() {
    var html = '<button class="filter-chip active" data-category="all">All</button>';
    
    // Add all categories from JSON
    for (var cat in galleryData) {
      if (galleryData.hasOwnProperty(cat) && galleryData[cat].length > 0) {
        html += '<button class="filter-chip" data-category="' + cat + '">' + cat + '</button>';
      }
    }
    
    filterContainer.innerHTML = html;

    // Attach click listeners to chips
    var chips = filterContainer.querySelectorAll(".filter-chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        
        var category = chip.getAttribute("data-category");
        activeCategory = category;
        currentPage = 1; // Reset to page 1 on filter change
        updateFilteredItems();
        renderGrid();
      });
    });
  }

  // Update currentFilteredItems based on activeCategory
  function updateFilteredItems() {
    currentFilteredItems = [];
    allGalleryItems.forEach(function (item) {
      if (activeCategory === "all" || item.category === activeCategory) {
        currentFilteredItems.push(item);
      }
    });
  }

  // Render Image Cards Grid & Pagination for current page
  function renderGrid() {
    var startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    var endIndex = Math.min(startIndex + ITEMS_PER_PAGE, currentFilteredItems.length);
    var pageItems = currentFilteredItems.slice(startIndex, endIndex);

    var html = '';
    
    if (pageItems.length === 0) {
      html = '<div class="ue-no-posts-found" style="width: 100%; text-align: center; padding: 40px; color: var(--text-muted); font-weight: 600;">No images found.</div>';
    } else {
      pageItems.forEach(function (item) {
        var imgUrl = item.url;
        var cat = item.category;
        
        // Extract filename to use as Alt tag
        var parts = imgUrl.split('/');
        var filename = parts[parts.length - 1].split('.')[0].replace(/-/g, ' ').replace(/_/g, ' ');
        // Capitalize filename words
        filename = filename.replace(/\b\w/g, function (l) { return l.toUpperCase(); });

        html += '<button class="gallery-item" type="button" data-category="' + cat + '" data-full="' + imgUrl + '">';
        html += '  <img src="' + imgUrl + '" alt="' + filename + '" loading="lazy">';
        html += '  <span class="chip">' + cat + '</span>';
        html += '</button>';
      });
    }
    
    gridContainer.innerHTML = html;

    // Smooth fade-in grid loading transition
    gridContainer.style.opacity = '0';
    gridContainer.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(function () {
      gridContainer.style.opacity = '1';
    }, 50);

    // Render Pagination Buttons
    renderPagination();

    // Add click listeners to items to open lightbox
    var items = gridContainer.querySelectorAll(".gallery-item");
    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var fullUrl = item.getAttribute("data-full");
        openLightbox(fullUrl);
      });
    });
  }

  // Render pagination buttons dynamically
  function renderPagination() {
    if (!paginationContainer) return;

    var totalPages = Math.ceil(currentFilteredItems.length / ITEMS_PER_PAGE);
    
    // Hide pagination if only 1 page
    if (totalPages <= 1) {
      paginationContainer.innerHTML = '';
      return;
    }

    var html = '';
    
    // Prev Button
    html += '<button class="page-btn" id="page-prev" ' + (currentPage === 1 ? 'disabled' : '') + ' aria-label="Previous page">&lt;</button>';

    // Page numbers
    for (var i = 1; i <= totalPages; i++) {
      html += '<button class="page-btn ' + (currentPage === i ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
    }

    // Next Button
    html += '<button class="page-btn" id="page-next" ' + (currentPage === totalPages ? 'disabled' : '') + ' aria-label="Next page">&gt;</button>';

    paginationContainer.innerHTML = html;

    // Wire up events
    var pageBtns = paginationContainer.querySelectorAll(".page-btn");
    pageBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.id === "page-prev") {
          if (currentPage > 1) {
            currentPage--;
            renderGrid();
            window.scrollTo({ top: gridContainer.offsetTop - 120, behavior: 'smooth' });
          }
        } else if (btn.id === "page-next") {
          if (currentPage < totalPages) {
            currentPage++;
            renderGrid();
            window.scrollTo({ top: gridContainer.offsetTop - 120, behavior: 'smooth' });
          }
        } else {
          var page = parseInt(btn.getAttribute("data-page"), 10);
          if (currentPage !== page) {
            currentPage = page;
            renderGrid();
            window.scrollTo({ top: gridContainer.offsetTop - 120, behavior: 'smooth' });
          }
        }
      });
    });
  }

  // Setup Lightbox Event Handlers
  function setupLightbox() {
    if (!lightbox || !lightboxClose) return;

    // Close on click
    lightboxClose.addEventListener("click", closeLightbox);
    
    // Close on background overlay click
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Navigate handlers
    lightboxPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      navigateLightbox(-1);
    });

    lightboxNext.addEventListener("click", function (e) {
      e.stopPropagation();
      navigateLightbox(1);
    });

    // Keyboard handlers
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        navigateLightbox(-1);
      } else if (e.key === "ArrowRight") {
        navigateLightbox(1);
      }
    });
  }

  // Open Lightbox
  function openLightbox(url) {
    lightboxImg.src = url;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden"; // Prevent background scrolling

    // Track active index in the full filtered items list (so the user can cycle through everything in this category)
    currentActiveIndex = currentFilteredItems.findIndex(function (item) {
      return item.url === url;
    });
    if (currentActiveIndex === -1) currentActiveIndex = 0;
    
    updateCaption();
  }

  // Close Lightbox
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = ""; // Restore background scrolling
    lightboxImg.src = "";
  }

  // Navigate lightbox slides
  function navigateLightbox(dir) {
    if (currentFilteredItems.length <= 1) return;

    currentActiveIndex += dir;
    if (currentActiveIndex < 0) {
      currentActiveIndex = currentFilteredItems.length - 1;
    } else if (currentActiveIndex >= currentFilteredItems.length) {
      currentActiveIndex = 0;
    }

    var newUrl = currentFilteredItems[currentActiveIndex].url;
    lightboxImg.src = newUrl;
    updateCaption();
  }

  // Update caption title based on image URL
  function updateCaption() {
    var item = currentFilteredItems[currentActiveIndex];
    if (!item) return;
    
    var url = item.url;
    var activeCat = item.category;

    var parts = url.split('/');
    var filename = parts[parts.length - 1].split('.')[0].replace(/-/g, ' ').replace(/_/g, ' ');
    // Capitalize filename words
    filename = filename.replace(/\b\w/g, function (l) { return l.toUpperCase(); });

    lightboxCaption.textContent = activeCat + " — " + filename;
  }

  // Run on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
