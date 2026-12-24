// abstract: the full published abstract. bib: BibTeX fields that differ from the display `venue`
// (journal or booktitle, volume, number, pages, series, publisher, year if it differs); see src/lib/bibtex.js.
export const publications = [
  {
    title: "Quantum Convolutional Neural Network for Slum Classification using Sentinel-2 Imagery",
    authors: "Archana G. Pai, Rupesh Kumar Yadav Mediboyina, Krishna Mohan Buddhiraju, Surya S. Durbha",
    venue: "Quantum Information Processing, 25(4), Article 119",
    year: "2026",
    status: "Journal article",
    description:
      "Hybrid quantum-classical model for Sentinel-2 slum classification using Multi-Channel Quantum Image encoding and stratified sampling for class imbalance.",
    abstract: "Mumbai, a coastal megacity with a tropical climate and hilly topography, is one of the most populated cities in the world with a sizeable portion of its population living in slums. The continual expansion of slum areas places significant strain on the government’s capacity to provide essential services and also challenges efforts of urban planning. This study explores the novel application of Multi-channel Quantum Convolutional Neural Networks (MQCNNs) for slum classification using Sentinel-2 satellite imagery. While traditional machine learning models and deep CNNs have been employed for informal settlement detection, they often struggle with class imbalance, high intra-class variability, and limited training data. We propose a hybrid quantum–classical model based on Multi-Channel Quantum Image (MCQI) encoding and evaluate its performance against a structurally analogous classical CNN. To address the significant class imbalance in the dataset, we apply a stratified sampling strategy based on spectral intensity binning. Our results demonstrate that the MQCNN achieves superior performance, particularly on the minority (slum) class, with a test accuracy of 94.8% and an F1 score of 0.933, outperforming the classical CNN baseline. Ablation studies confirm the importance of sampling strategy and label purity thresholds. Comparable improvements have also been reported for the Jakarta dataset. These findings underscore the potential of quantum learning architectures in remote sensing tasks with limited or imbalanced data.",
    bib: { journal: "Quantum Information Processing", volume: "25", number: "4", pages: "119", publisher: "Springer" },
    doi: "https://doi.org/10.1007/s11128-026-05134-z",
    link: "https://link.springer.com/article/10.1007/s11128-026-05134-z",
    tags: ["Quantum ML", "Remote Sensing", "Sentinel-2", "Computer Vision"]
  },
  {
    title: "Enhancing Hyperspectral Imagery Classification using CNN and ViT",
    authors: "Rupesh Kumar Yadav Mediboyina, Rishika Ayyalapu, Sanjana Gose, B. N. Shashank, S. Nagesh Bhattu",
    // Presented at PReMI 2025 (11-14 Dec 2025, Delhi), so the site shows 2025. Springer published the
    // LNCS volume in April 2026, so the citation (bib.year) says 2026.
    venue: "Pattern Recognition and Machine Intelligence (PReMI 2025), Springer LNCS, pp. 323–332",
    venueLabel: "PReMI, Springer LNCS",
    year: "2025",
    status: "Conference chapter",
    description:
      "Study of CNN and Vision Transformer based approaches for hyperspectral image classification with spectral-spatial feature processing.",
    abstract: "Deep Learning Algorithms are becoming predominant in Remote sensing, particularly in Hyperspectral Images (HSI), while Convolutional Neural Networks (CNN) and their variations are widely employed due to their proficiency in extracting local features, their limitations in capturing sequential properties of spectral characteristics have led to increased attention on transformers. In computer vision, there’s a notable shift towards Vision Transformer (ViT)-based models. However, these models lack image-specific inductive bias, such as translational equivariance and locality. The application of transformers in HSI faces a critical challenge due to the absence of suitable pre-processing and optimization methods, significantly impacting the overall performance of the models. To address this, we adopt a ViT-based backbone and incorporate pre-processing strategies inspired by spectral–spatial residual networks (SSRN) to effectively extract and analyze the spectral and spatial features of hyperspectral data. By combining these techniques, the proposed model demonstrates a significant improvement in accuracy, even when trained on fewer samples compared to previous approaches. The implementation code is available at github.com/ShashNagendra/HSI-Image-Classification-using-CNN-and-ViT.",
    bib: { booktitle: "Pattern Recognition and Machine Intelligence (PReMI 2025)", series: "Lecture Notes in Computer Science", pages: "323--332", year: "2026", publisher: "Springer" },
    doi: "https://doi.org/10.1007/978-3-032-18477-1_34",
    link: "https://link.springer.com/chapter/10.1007/978-3-032-18477-1_34",
    tags: ["Hyperspectral Imaging", "Vision Transformers", "Remote Sensing"]
  },
  {
    title: "Slum Detection Using U-Net Attention Gate on Mid-Resolution Satellite Imagery",
    authors: "Archana G. Pai, Aaron Augustine, Rupesh Kumar Yadav Mediboyina, Ankit Jha, Krishna Mohan Buddhiraju, Surya S. Durbha",
    venue: "Journal of the Indian Society of Remote Sensing, pp. 1–14",
    year: "2026",
    status: "Journal article",
    description:
      "Co-authored work on an attention-gated U-Net for slum detection from Sentinel-2 imagery (all bands up to 20 m) over Mumbai, with four spectral indices and an ignore mask, and cross-city transfer to Jakarta.",
    abstract: "Slum detection has emerged as a critical area of research in urban studies and remote sensing, driven by the need for effective urban planning, resource allocation, and policy intervention during disaster management. Detecting slums from satellite imagery presents a significant challenge due to variations in building materials, density, spatial organization, and local environmental factors, making it difficult to establish a universal detection approach. This study makes use of all bands of Sentinel-2 up to 20 m along with four spectral indices and an ignore mask to detect slum pockets in Mumbai. An attention mechanism is incorporated into U-Net architectures to enhance feature representation and improve classification performance. The model was further evaluated for generalization and transferability on a patch from the Jakarta dataset, where it demonstrated strong performance in slum classification. This work can be used by government bodies to continuously track and monitor the growth of slum areas and assist decision-makers in making informed decisions. Our proposed method with the attention module focuses on the most relevant spatial and contextual information within the image, strengthening discriminative feature learning and achieving superior results for slum detection.",
    bib: { journal: "Journal of the Indian Society of Remote Sensing", publisher: "Springer" },
    doi: "https://doi.org/10.1007/s12524-026-02514-x",
    link: "https://link.springer.com/article/10.1007/s12524-026-02514-x",
    tags: ["Remote Sensing", "Sentinel-2", "Semantic Segmentation"]
  },
  {
    title: "Graph-Based Stance Grouping in Multi-Participant Discussions",
    authors: "Lamim Zakir Pronay, Mohan Koruprolu, Rupesh Kumar Yadav Mediboyina, Venna Nithin Krishna, Sathvik Narala, Vishwachandra Moola",
    venue: "Advances in Computer Science Research, Proceedings of the International Conference on Sustainability Innovation in Computing and Engineering (ICSICE 2024), pp. 1572–1582",
    year: "2025",
    status: "Conference paper",
    description:
      "Co-authored a research paper introducing a Graph-Based approach for Detecting and Grouping Stance in Multi-Participant Discussions.",
    abstract: "Motivated by the need for identifying and propagating stances along debate threads where this correspondence can be elusive, we present a stance propagation model built on the Heat Diffusion algorithm, and show that it can effectively spread stances over the nodes of a debate thread. Our authors are represented by the nodes of our model, posts written are oriented to the edges in this case, data has been retrieved from the CreateDebate platform. The experimental results show that the proposed model achieves comparable performance as the current state-of-the-art models. This algorithm has shown to be very effective at growing stances in unsupervised settings and, as such, these results provide valuable insight into the evolution of online debates.",
    bib: { booktitle: "Proceedings of the International Conference on Sustainability Innovation in Computing and Engineering (ICSICE 2024)", series: "Advances in Computer Science Research", pages: "1572--1582", publisher: "Atlantis Press" },
    doi: "https://doi.org/10.2991/978-94-6463-718-2_131",
    link: "https://www.atlantis-press.com/proceedings/icsice-24/126011314",
    tags: ["NLP", "Graph Algorithms", "Stance Detection"]
  }
];
