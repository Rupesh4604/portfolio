// Body of "DINOv3 for Remote Sensing: A Review" (HTML, sanitised when shown).
// Facts are from the DINOv3 technical report (arXiv 2508.10104), section 8; checked 2026-12-03.
export default `
<p>In August 2025 Meta released <a href="https://arxiv.org/abs/2508.10104">DINOv3</a>, a self-supervised vision model trained without labels. Most coverage focused on natural images, but one section of the technical report matters a lot for Earth observation: the authors trained a second DINOv3 on satellite imagery and compared both models against remote-sensing foundation models. This post reviews what they did, what the results show, and what DINOv3 does not cover.</p>

<h2>What DINOv3 is</h2>
<p>DINOv3 continues the DINO line of self-distillation: a student network learns to match a teacher on different views of the same image, with no labels involved. Three changes make it a step up from DINOv2:</p>
<ul>
<li><strong>Scale.</strong> The teacher is a custom 7-billion-parameter ViT with 16-pixel patches and rotary position embeddings, trained on a curated set of web images.</li>
<li><strong>Gram anchoring.</strong> Long self-supervised training tends to improve global features while the per-patch (dense) features slowly get worse. Gram anchoring is a new regularisation step that stops that degradation, which is what makes the dense features unusually clean.</li>
<li><strong>A family of models.</strong> The 7B teacher is distilled into ViT-Small, Base and Large models and ConvNeXt variants, so the features can be used on modest hardware. The report notes that the distilled ViT-L comes close to the 7B teacher on many tasks.</li>
</ul>
<p>Dense features are the reason this matters for remote sensing. Segmentation, detection and per-pixel regression all read the patch features directly, and DINOv3 is designed to be used frozen, with only a small head trained on top.</p>

<h2>The satellite model</h2>
<p>To test whether the recipe works outside web photos, the authors pre-trained a second 7B model on <strong>SAT-493M</strong>: 493 million 512 × 512 crops sampled from Maxar RGB orthorectified imagery at 0.6 m resolution. They kept the web model's hyperparameters, changing only the colour normalisation and the training length: 100k iterations on 256-pixel crops, 10k iterations with Gram anchoring, then 8k steps at 512 pixels. As with the web model, they distilled it into a ViT-L for everyday use.</p>

<h2>Results</h2>
<h3>Canopy height</h3>
<p>Estimating tree height from a single image is a physical, metric task: the model has to recover continuous structure despite changes in slope, sun angle, viewing geometry and haze. With a frozen backbone and a DPT decoder, the 7B satellite model set new state-of-the-art results, cutting mean absolute error from 2.4 to 2.2 m on the SatLidar1M validation set, from 3.4 to 3.2 m on its test set, and from 2.42 to 2.02 m on Open-Canopy, which pairs SPOT imagery with aerial LiDAR over 87,000 km² of France.</p>
<p>Two details stand out. The distilled ViT-L performed about as well as the 7B model and was the best of all on the Neon test set. And the web-trained 7B model, which never saw a satellite image in pre-training, beat the earlier satellite-trained model of Tolan et al. on three of these benchmarks but stayed behind the DINOv3 satellite model.</p>

<h3>GEO-Bench and high-resolution benchmarks</h3>
<p>On GEO-Bench classification and segmentation tasks, plus LoveDA (land cover), iSAID (object segmentation) and DIOR (detection), the frozen satellite and web models together set new state-of-the-art results on 12 of 15 tasks. The comparison is worth reading carefully: DOFA and Prithvi-EO-2.0 used all available optical bands and were fine-tuned, while DINOv3 used <strong>RGB only</strong> and stayed frozen.</p>
<p>The surprise is the web model. It was very competitive on GEO-Bench and set leading results on LoveDA and DIOR, where object boundaries matter more than spectral detail.</p>

<h2>What the results mean</h2>
<p>The authors' own conclusion is that the value of domain-specific pre-training depends on the task. The satellite model is better on metric tasks like canopy height, where sensor-specific priors and consistent radiometry matter. The web model is as good or better on semantic tasks, where diverse, general representations pay off. They also note that this challenges a trend in geospatial foundation models toward satellite-specific techniques such as multi-temporal aggregation, multi-sensor fusion and metadata conditioning: for boundary-driven tasks, general-purpose self-supervised learning can match them.</p>

<h2>What DINOv3 does not cover</h2>
<p>The results are strong, but the scope is narrower than the whole of Earth observation:</p>
<ul>
<li><strong>RGB only.</strong> The satellite model saw three bands. Infrared and shortwave-infrared bands, SAR and hyperspectral data were not part of pre-training. For Open-Canopy's fourth (infrared) channel, the authors added it by averaging the RGB weights of the first layer, a workaround rather than learned spectral understanding.</li>
<li><strong>One sensor, one resolution.</strong> Pre-training used 0.6 m Maxar imagery. Freely available archives like Sentinel-2 at 10 m look very different.</li>
<li><strong>Single images.</strong> There is no notion of time, so crop cycles, floods and other change still need models built for time series.</li>
<li><strong>Cost.</strong> The 7B model is expensive to run; in practice the distilled ViT-L is the one to start with, which the results support.</li>
</ul>
<p>Those are exactly the areas where remote-sensing models such as Prithvi-EO-2.0, Galileo and TerraMind focus, which I cover in <a href="/blog/a-survey-of-geospatial-foundation-models">A Survey of Geospatial Foundation Models</a>.</p>

<h2>How to use it</h2>
<ol>
<li>For high-resolution RGB imagery (aerial or commercial satellite), start with the frozen satellite ViT-L and a light decoder.</li>
<li>Run the web ViT-L on the same task. For segmentation and detection it may do as well or better.</li>
<li>Keep a supervised baseline, such as a UNet trained on the same labels, to know what the backbone actually adds.</li>
<li>For multispectral, SAR or time-series problems, compare against a model pre-trained on that data before settling on DINOv3.</li>
</ol>
`;
