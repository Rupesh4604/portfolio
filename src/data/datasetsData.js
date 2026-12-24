// Datasets shared on Kaggle (shown on /research).
// `source` credits whoever created the data; `citedIn` lists papers that link to this copy.
export const datasets = [
  {
    title: "WHU-Hi Hyperspectral Dataset",
    url: "https://www.kaggle.com/datasets/rupeshkumaryadav/whu-hyperspectral-dataset",
    description:
      "Drone-borne hyperspectral images of three farming areas in China (LongKou, HanChuan and HongHu), with 270+ bands and labelled crops. I share this copy on Kaggle so it is easy to use in notebooks.",
    downloads: "1,400+ downloads",
    source: { label: "Wuhan University (RSIDEA)", url: "http://rsidea.whu.edu.cn/resource_WHUHi_sharing.htm" },
    citedIn: [
      {
        authors: "N’dri et al.",
        title: "Hierarchical Clustering and Schur Complement for Automatic Hyperspectral Band Selection",
        venue: "Modelling (MDPI), 2026",
        url: "https://doi.org/10.3390/modelling7040158",
      },
    ],
  },
];
