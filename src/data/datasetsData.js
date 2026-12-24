// Datasets shared on Hugging Face and Kaggle (shown on /research).
// `source` credits whoever created the data (url optional); `citedIn` lists papers that link to this copy.
export const datasets = [
  {
    title: "Mumbai Sentinel-2 Slum Segmentation",
    host: "Hugging Face",
    url: "https://huggingface.co/datasets/Rupeshkumar03/Mumbai-Sentinel-2-Slum-Segmentation",
    description:
      "Sentinel-2 imagery of Mumbai from 2015–16 (red, green, blue and near-infrared at 10 m), with a slum or non-slum label for every pixel, taken from a government survey. Provided as GeoTIFF, NumPy and HDF5 files.",
    tag: "CC BY 4.0",
    source: { label: "M Rupesh Kumar Yadav, IIT Bombay" },
    citedIn: [],
  },
  {
    title: "WHU-Hi Hyperspectral Dataset",
    host: "Kaggle",
    url: "https://www.kaggle.com/datasets/rupeshkumaryadav/whu-hyperspectral-dataset",
    description:
      "Drone-borne hyperspectral images of three farming areas in China (LongKou, HanChuan and HongHu), with 270+ bands and labelled crops.",
    tag: "1,400+ downloads",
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
