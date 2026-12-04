/*
 * EDIT THIS FILE ONLY.
 * 修改引号里的文字即可；数组中增删整项即可调整履历。
 * publications[].links 里留空或删掉的项不会显示。
 * news 文本里用 **文字** 可以加粗；日期写成 YYYY.MM.DD 且还没到时，会自动标 upcoming。
 */
window.PROFILE = {
  name: "Liang You",
  shortName: "liang.you",
  field: "biostatistics",
  pageTitle: "Page of Liang",
  description:
    "Liang You is a PhD student in Biostatistics developing AI methods for biomedical science, from spatial transcriptomics and cell segmentation to Alzheimer's disease.",
  position: "PhD Student in Biostatistics",
  affiliation: "University of Pittsburgh",
  location: "Pittsburgh, PA",
  timezone: "America/New_York",
  status: "Looking for Summer 2027 internship",
  bio:
    "I develop AI methods for biomedical science, working with omics data such as spatial transcriptomics and with cell segmentation for tissue imaging. My dissertation research focuses on neurodegeneration, specifically Alzheimer's disease. I also work on uncertainty quantification, and I am eager to explore a wide range of problems in AI for health.",
  photo: "assets/before_the_sphinx.jpg",
  photoLabel: "before_the_sphinx.jpg",
  email: "liangyou03@pitt.edu",
  github: "https://github.com/liangyou03",
  cv: "assets/cv.pdf", // 用你的 CV 替换 site/assets/cv.pdf（文件名保持不变）即可

  news: [
    {
      date: "2026.12",
      text: "StatValidBench accepted to the **AAAI 2027 Main Technical Track**.",
    },
    {
      date: "2026.10.27",
      text: "Workshop on fine-tuning foundation models for cell segmentation, hosted by Pitt CRCD and **NVIDIA**.",
    },
    {
      date: "2026.09",
      text: "SimplexUQ accepted to NeurIPS 2026.",
    },
    {
      date: "2026.08",
      text: "Received the **Best Ph.D. Qualifying Exam Performance Award** at the University of Pittsburgh.",
    },
    {
      date: "2026.07",
      text: "Travel award for the ICML 2026 Workshop on Structured Data for Health.",
    },
    {
      date: "2025.08",
      text: "Started the PhD in Biostatistics at the University of Pittsburgh.",
    },
  ],

  publications: [
    {
      authors: [
        { name: "L. You", self: true, corresponding: true },
        { name: "J. Hu" },
        { name: "Z. Zhou" },
        { name: "C. Wu" },
        { name: "D. Zhu" },
        { name: "Z. Wang" },
        { name: "C. Xie" },
      ],
      title: "StatValidBench: Benchmarking Statistical Conclusion Support in Data Analysis Agents",
      venue: "AAAI 2027 Main Technical Track (accepted)",
      links: {},
    },
    {
      authors: [
        { name: "L. You", self: true },
        { name: "J. L. Durbin" },
        { name: "G. Meng" },
        { name: "W. Stallaert" },
        { name: "G. Li" },
        { name: "S. Uttam" },
        { name: "H. Feng" },
        { name: "J. R. Glausier", corresponding: true },
        { name: "J. Wang", corresponding: true },
      ],
      title: "Overcoming segmentation bottlenecks in brain tissue for spatial proteomic inference at population scale",
      venue: "bioRxiv preprint, 2026",
      links: {
        bioRxiv: "https://www.biorxiv.org/content/10.64898/2026.10.22.761199v1",
      },
    },
    {
      authors: [
        { name: "L. You", self: true, corresponding: true },
        { name: "H. Shi" },
        { name: "D. Ou" },
      ],
      title: "SimplexUQ: An Evaluation Framework and Benchmark for Conformal Uncertainty on Simplex-Valued Predictions",
      venue: "NeurIPS 2026",
      links: {
        arXiv: "https://arxiv.org/abs/2610.00523",
        PDF: "https://arxiv.org/pdf/2610.00523",
      },
      bibtex: `@inproceedings{you2026simplexuq,
  title     = {SimplexUQ: An Evaluation Framework and Benchmark for Conformal Uncertainty on Simplex-Valued Predictions},
  author    = {You, Liang and Shi, Hengyu and Ou, Dongwen},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026},
  eprint    = {2610.00523},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url       = {https://arxiv.org/abs/2610.00523}
}`,
    },
    {
      authors: [
        { name: "L. You", self: true, corresponding: true },
        { name: "D. Ou" },
        { name: "H. Shi" },
        { name: "S. Dai" },
      ],
      title: "Missingness-Aware Conformal Prediction Under Cross-Hospital Distribution Shift",
      venue: "ICML 2026 Workshop on Structured Data for Health (SD4H)",
      links: {
        arXiv: "https://arxiv.org/abs/2609.30781",
        PDF: "https://arxiv.org/pdf/2609.30781",
      },
      bibtex: `@misc{you2026missingness,
  title         = {Missingness-Aware Conformal Prediction Under Cross-Hospital Distribution Shift},
  author        = {You, Liang and Ou, Dongwen and Shi, Hengyu and Dai, Siyuan},
  year          = {2026},
  eprint        = {2609.30781},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url           = {https://arxiv.org/abs/2609.30781}
}`,
    },
    {
      authors: [
        { name: "H. Su", equal: true },
        { name: "L. You", self: true, equal: true },
        { name: "B. Jiang", equal: true },
        { name: "Z. Wu" },
        { name: "G. Kong", corresponding: true },
        { name: "Y. Feng", corresponding: true },
      ],
      title: "Machine Learning-based Early Detection of Intraoperative Anaphylaxis Among Patients with Hypotension Using Real-World Physiological Time Series Data",
      venue: "Journal of Medical Systems, 50(1), 128, 2026",
      links: {
        DOI: "https://doi.org/10.1007/s10916-026-02452-8",
      },
      bibtex: `@article{su2026anaphylaxis,
  title   = {Machine Learning-based Early Detection of Intraoperative Anaphylaxis Among Patients with Hypotension Using Real-World Physiological Time Series Data},
  author  = {Su, H. and You, Liang and Jiang, B. and Wu, Z. and Kong, G. and Feng, Y.},
  journal = {Journal of Medical Systems},
  volume  = {50},
  number  = {1},
  pages   = {128},
  year    = {2026},
  doi     = {10.1007/s10916-026-02452-8}
}`,
    },
  ],

  workshops: [
    {
      title: "Foundation models for cell segmentation: fine-tuning and population-scale analysis",
      role: "Workshop instructor",
      presenters: [
        { name: "Jiebiao Wang" },
        { name: "Liang You", self: true },
      ],
      host: "Pitt Center for Research Computing and Data × **NVIDIA**",
      url: "https://www.crc.pitt.edu/crcd-workshops/bioinformatics-workshops",
    },
  ],

  honors: [
    {
      title: "Best Ph.D. Qualifying Exam Performance Award",
      institution: "University of Pittsburgh",
      year: "2026",
    },
    {
      title: "Travel Award",
      institution: "ICML Workshop on Structured Data for Health (SD4H)",
      year: "2026",
    },
  ],

  education: [
    {
      institution: "University of Pittsburgh",
      degree: "Ph.D. in Biostatistics",
      date: "2025 → now",
      detail: "",
    },
    {
      institution: "University of California, Santa Barbara",
      degree: "Visiting Student",
      date: "Fall 2023",
      detail: "",
    },
    {
      institution: "Xiamen University",
      degree: "B.S. in Statistics",
      date: "2021 → 2025",
      detail: "",
    },
  ],
};