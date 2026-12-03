// Body of "A Survey of Geospatial Foundation Models" (HTML, sanitised when shown).
// Facts are from the linked papers' abstracts; checked 2026-12-03.
export default `
<p>A geospatial foundation model (GeoFM) is a large network pre-trained on unlabelled Earth observation data so that one backbone can be adapted to many mapping tasks: land cover, crops, floods, buildings, forests. The idea is borrowed from language and natural-image models, but satellite data breaks enough of their assumptions that the field has grown its own set of methods. This post walks through what makes the data different, the main ways these models are pre-trained, how they are evaluated, and what that evaluation says about when to use one.</p>

<h2>Why Earth observation needs its own models</h2>
<p>A photo from a phone has three colour channels, one viewpoint and one moment in time. A satellite archive has none of those limits:</p>
<ul>
<li><strong>More than RGB.</strong> Multispectral sensors such as Sentinel-2 and Landsat record infrared and shortwave-infrared bands that carry most of the signal for vegetation, water and soil. Hyperspectral sensors record hundreds of narrow bands.</li>
<li><strong>More than optical.</strong> Synthetic aperture radar (SAR) sees through cloud and at night, and elevation, weather and other gridded layers line up with the imagery.</li>
<li><strong>Time.</strong> The same place is revisited every few days, so a crop, a flood or a new building is often visible only as a change over time.</li>
<li><strong>Scale.</strong> Pixels range from tens of centimetres to tens of metres, and the objects of interest range from a boat a couple of pixels wide to a glacier thousands of pixels across.</li>
<li><strong>Few labels, plenty of pixels.</strong> Ground truth needs field work or expert annotation, while unlabelled imagery arrives every day. That imbalance is the main argument for self-supervised pre-training.</li>
</ul>

<h2>How GeoFMs are pre-trained</h2>
<p>Most models fall into a few families. The lines between them blur, and newer models often combine objectives.</p>

<h3>Masked image modelling</h3>
<p>The model hides most of an image's patches and learns to reconstruct them. <a href="https://arxiv.org/abs/2207.08051">SatMAE</a> adapted the masked autoencoder to satellite imagery by grouping spectral bands into separate tokens with their own encodings and by masking patches independently across time. <a href="https://arxiv.org/abs/2212.14532">Scale-MAE</a> ties the positional encoding to the ground area an image covers rather than its pixel size, so the model learns that the same pixels can mean different distances on the ground. <a href="https://arxiv.org/abs/2412.02732">Prithvi-EO-2.0</a>, from NASA and IBM, applies the approach to 4.2 million global time series from the Harmonized Landsat and Sentinel-2 archive at 30 m, with temporal and location embeddings.</p>

<h3>Contrastive and hybrid objectives</h3>
<p>Contrastive learning pulls together representations of things that belong together, such as an optical and a radar image of the same place at the same time. <a href="https://arxiv.org/abs/2311.00566">CROMA</a> combines that radar–optical contrast with masked reconstruction and shows the two objectives complement each other. <a href="https://arxiv.org/abs/2502.09356">Galileo</a> pairs masked modelling with two contrastive losses, one aimed at global and one at local features, so a single model can handle many modalities across space and time and both small, fast objects and large, slow ones.</p>

<h3>Sensor-flexible and generative models</h3>
<p>Fixing the input bands at pre-training time makes a model hard to reuse on a new sensor. <a href="https://arxiv.org/abs/2403.15356">DOFA</a> addresses this with a hypernetwork conditioned on each band's wavelength, so one model accepts inputs from several satellites with different numbers of bands. <a href="https://arxiv.org/abs/2504.11171">TerraMind</a> goes further: it is an any-to-any generative model pre-trained on nine geospatial modalities, and it can generate a missing modality during fine-tuning or inference to help the task at hand, which its authors call Thinking-in-Modalities.</p>

<h3>Embedding fields</h3>
<p><a href="https://arxiv.org/abs/2507.22291">AlphaEarth Foundations</a> from Google DeepMind takes a different route. Instead of handing users a backbone to fine-tune, it publishes the output: global, annual, analysis-ready embedding layers for 2017 to 2024. A map is then built by training a small model on those embeddings with whatever sparse labels are available.</p>

<h3>General-purpose vision models</h3>
<p>The newest twist is that models trained on ordinary web images are now competitive on satellite tasks. DINOv3 is the clearest example, and its authors also trained a version on satellite imagery; I look at both in <a href="/blog/dinov3-for-remote-sensing-a-review">DINOv3 for Remote Sensing: A Review</a>.</p>

<div class="table-wrap">
<table>
<thead><tr><th>Model</th><th>Year</th><th>Pre-training</th><th>Inputs</th></tr></thead>
<tbody>
<tr><td>SatMAE</td><td>2022</td><td>Masked autoencoder</td><td>Multispectral, time series</td></tr>
<tr><td>Scale-MAE</td><td>2022</td><td>Scale-aware masked autoencoder</td><td>Optical, many resolutions</td></tr>
<tr><td>CROMA</td><td>2023</td><td>Contrastive + masked reconstruction</td><td>Multispectral + SAR</td></tr>
<tr><td>DOFA</td><td>2024</td><td>Wavelength-conditioned continual pre-training</td><td>Five sensor types</td></tr>
<tr><td>Prithvi-EO-2.0</td><td>2024</td><td>Masked modelling, temporal and location embeddings</td><td>Landsat + Sentinel-2 time series</td></tr>
<tr><td>Galileo</td><td>2025</td><td>Masked modelling + global and local contrastive</td><td>Optical, SAR, elevation, weather and more</td></tr>
<tr><td>TerraMind</td><td>2025</td><td>Any-to-any generative</td><td>Nine modalities</td></tr>
<tr><td>AlphaEarth Foundations</td><td>2025</td><td>Embedding field</td><td>Many sources, released as embeddings</td></tr>
</tbody>
</table>
</div>

<h2>How they are evaluated</h2>
<p>For a while every paper picked its own downstream datasets, which made results hard to compare. Two benchmarks now do most of the work.</p>
<p><a href="https://arxiv.org/abs/2306.03831">GEO-Bench</a> bundles six classification and six segmentation tasks chosen to be relevant to Earth monitoring, with a fixed protocol for evaluating and aggregating results. Many models, including Prithvi-EO-2.0 and DINOv3, report on it.</p>
<p><a href="https://arxiv.org/abs/2412.04204">PANGAEA</a> was built because existing evaluations were often too easy, too narrow, and concentrated on North America and Europe. It covers more datasets, resolutions, sensors and time settings, and it compares GeoFMs against plain supervised baselines such as a UNet and a vanilla ViT, including when labels are scarce. Its headline finding is the one worth remembering: GeoFMs do <strong>not</strong> consistently beat those supervised models.</p>

<h2>What this means in practice</h2>
<p>A GeoFM is a strong starting point, not a guaranteed win. A few questions decide whether one will help on a given problem:</p>
<ol>
<li><strong>Does it see your data?</strong> Match the sensor, the bands and the resolution. A model pre-trained on 30 m multispectral time series and one pre-trained on sub-metre RGB are good at different things.</li>
<li><strong>Does time matter?</strong> For crops, floods and other changes, prefer a model that takes time series rather than single images.</li>
<li><strong>How many labels do you have?</strong> Pre-training helps most when labels are few. With a large labelled set, the gap to a supervised model often closes.</li>
<li><strong>Is the task semantic or physical?</strong> The DINOv3 results suggest that boundary-heavy tasks such as segmentation and detection transfer well from general images, while physical quantities such as canopy height benefit from satellite-specific pre-training.</li>
<li><strong>Did you run the baseline?</strong> Always compare against a supervised UNet or ViT trained on the same labels. PANGAEA shows it is often closer than expected.</li>
</ol>

<h2>Where the field is heading</h2>
<p>Three directions stand out: models that accept any combination of sensors and time steps instead of a fixed input; language alignment, so that imagery can be searched and questioned in words; and global embedding products that let people make maps without running a large model at all. I keep a curated collection of these papers, with the models grouped by modality and training objective, at <a href="https://geofm.rupeshmediboyina.dev/">GeoFM Lab</a>.</p>
`;
