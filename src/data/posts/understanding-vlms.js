// Body of "Understanding VLMs" (HTML, sanitised when shown).
// Facts are from the linked papers' abstracts; checked 2026-12-03.
export default `
<p>Vision-language models (VLMs) connect images and text: they can match a photo to a caption, answer a question about a chart, or describe what changed between two satellite images. Under that one name sit two quite different kinds of model. This post explains both, how an image is turned into something a language model can read, where VLMs still fail, and what changes when the images come from space.</p>

<h2>Two kinds of vision-language model</h2>
<p><strong>Dual encoders</strong> have one network for images and one for text and map both into the same embedding space. They answer "how well do this image and this text match?" and are used for search, zero-shot classification and as the vision half of larger systems.</p>
<p><strong>Generative VLMs</strong> feed an image into a large language model, which then writes text conditioned on it. They answer open questions, describe scenes and follow instructions. Most chat assistants that accept images are of this kind.</p>

<h2>Dual encoders: CLIP and its successors</h2>
<p><a href="https://arxiv.org/abs/2103.00020">CLIP</a> (2021) was trained on 400 million image–text pairs from the internet with a simple task: given a batch of images and captions, predict which caption belongs to which image. Matching pairs are pulled together in the shared space and mismatched pairs pushed apart.</p>
<p>The payoff is zero-shot transfer. To classify an image you never trained on, you write the class names as text ("a photo of a harbour", "a photo of a forest"), embed them, and pick the one closest to the image. No labelled training set is needed, and the same embeddings support text-to-image search.</p>
<p><a href="https://arxiv.org/abs/2303.15343">SigLIP</a> replaced CLIP's softmax over the whole batch with a sigmoid loss on each image–text pair. Because each pair is scored on its own, the loss no longer depends on seeing every other pair in the batch, which makes training cheaper and works better at small batch sizes. SigLIP-style encoders are now a common choice for the vision side of generative VLMs.</p>

<h2>Generative VLMs: an encoder, a connector and an LLM</h2>
<p>Almost every generative VLM has the same three parts:</p>
<ol>
<li><strong>A vision encoder</strong>, usually a CLIP- or SigLIP-style ViT, that turns the image into a grid of patch features.</li>
<li><strong>A connector</strong> that translates those features into the language model's embedding space.</li>
<li><strong>A large language model</strong> that reads the translated image features alongside the text prompt and writes the answer.</li>
</ol>
<p>The designs differ mostly in the connector and in what gets trained.</p>
<ul>
<li><a href="https://arxiv.org/abs/2204.14198">Flamingo</a> (2022) bridged frozen pre-trained vision and language models and trained on web pages with images and text interleaved, which gave it few-shot abilities: show it a couple of examples in the prompt and it adapts.</li>
<li><a href="https://arxiv.org/abs/2301.12597">BLIP-2</a> (2023) kept both the image encoder and the LLM frozen and trained only a small Querying Transformer between them, in two stages. It beat the much larger Flamingo-80B on zero-shot visual question answering with far fewer trainable parameters.</li>
<li><a href="https://arxiv.org/abs/2304.08485">LLaVA</a> (2023) used a simple projection between the encoder and the LLM and focused on data instead: it used a text-only GPT-4 to write instruction-following conversations about images, then fine-tuned on them. <a href="https://arxiv.org/abs/2310.03744">LLaVA-1.5</a> showed how far the simple recipe goes, with a small MLP connector, 1.2 million public training samples and about a day of training on one 8-GPU node.</li>
</ul>
<p>Training usually happens in two steps. First an <strong>alignment</strong> stage on image–caption pairs teaches the connector to map image features into the LLM's space. Then <strong>visual instruction tuning</strong> on question–answer and conversation data teaches the model to follow requests.</p>

<h2>How an image becomes tokens</h2>
<p>The vision encoder cuts the image into patches, for example 14 or 16 pixels square, and produces one feature vector per patch. After the connector, each of those vectors acts like a word the LLM can attend to. A 336-pixel image cut into 14-pixel patches gives a 24 × 24 grid, so 576 image tokens before any text.</p>
<p>This is where resolution becomes a hard limit. Early models resized every image to one fixed size, so a small object could shrink to less than a patch and disappear. <a href="https://arxiv.org/abs/2409.12191">Qwen2-VL</a> introduced dynamic resolution: images of different sizes become different numbers of tokens instead of being squashed, with a position encoding (M-RoPE) that handles text, images and video together. The trade-off is cost, because attention grows with the number of tokens.</p>

<h2>Where VLMs fail</h2>
<ul>
<li><strong>Hallucination.</strong> VLMs describe objects that are not in the image. A <a href="https://arxiv.org/abs/2305.10355">systematic study</a> found the problem severe across models and tied it to the training data: objects that appear often in instruction data, or often appear together with what is in the image, are the ones most likely to be invented.</li>
<li><strong>Small objects and counting.</strong> If the object is smaller than a patch after resizing, the model cannot see it, and counting many small things is unreliable.</li>
<li><strong>Spatial relations.</strong> "Left of", "next to" and "between" are harder than naming objects, because the language model receives patch features, not an explicit layout.</li>
<li><strong>Confident wrong answers.</strong> The language model writes fluent text either way, so a wrong answer reads as convincingly as a right one.</li>
</ul>

<h2>VLMs for Earth observation</h2>
<p>Satellite and aerial images push on every one of those weaknesses: they are large, seen from above, full of small objects, and often more than RGB. General VLMs tend to give inaccurate or fabricated answers on them, which is the problem <a href="https://arxiv.org/abs/2311.15826">GeoChat</a> set out to fix. It handles high-resolution remote-sensing images, accepts a region as input as well as a whole image, and answers with grounded, region-level detail.</p>
<p>On the dual-encoder side, <a href="https://arxiv.org/abs/2306.11029">RemoteCLIP</a> tackled the lack of remote-sensing captions by converting existing detection boxes and segmentation masks into captions, producing a pre-training set about twelve times larger than the available image–text datasets combined.</p>
<p>Since then the work has moved toward image time series, pixel-level answers such as masks, and reasoning trained with reinforcement learning. I track these models in the vision-language section of <a href="https://geofm.rupeshmediboyina.dev/">GeoFM Lab</a>, and the vision backbones they build on in <a href="/blog/a-survey-of-geospatial-foundation-models">A Survey of Geospatial Foundation Models</a>.</p>

<h2>Choosing one</h2>
<ol>
<li>For search, tagging or zero-shot labels, a dual encoder is cheaper and easier to evaluate than a generative model.</li>
<li>For open questions, descriptions and multi-step requests, use a generative VLM, and check its input resolution against the size of what you need it to see.</li>
<li>Test for hallucination on your own images: ask about objects that are absent, and count answers you can verify.</li>
</ol>
`;
