# NeurIPS 2026 papers for Amit

Compiled 2026-12-06 from the official NeurIPS 2026 listing: 9,108 unique accepted papers (7,892 main track, 970 Evaluations & Datasets track, 137 position papers, 87 journal-track and 22 other). 133 orals and 334 spotlights. Citation counts are from Semantic Scholar on 2026-12-06. The conference opens today in Sydney; awards were not announced as of the latest preview post I found ([Nov 23](https://aiconnections.substack.com/p/neurips-2026-the-10-papers-worth)).

One NeurIPS 2026 paper is about fNIRS (fNIRSAtlas, a benchmark in the datasets track) and none mention diffuse optical tomography. The only other near-infrared paper does sleep staging from NIR video.

## Top 20, ranked

| # | Paper | Who | Type | Cites | Why it matters to you |
|---|---|---|---|---|---|
| 1 | [fNIRSAtlas: A Large-Scale Benchmark for Functional Near-Infrared Spectroscopy Classification](https://neurips.cc/virtual/2026/poster/139300) · [arXiv](https://arxiv.org/abs/2611.10082) | Tuukka Ruotsalo (University of Copenhagen, Denmark and LUT University, Finland) | Poster, E&D track | 0 | The only fNIRS paper at either venue this year: 23 tasks from 19 public datasets with a raw-to-evaluation pipeline. Your modality now has an ML benchmark, and deep models trained on small data held up poorly on it. |
| 2 | [Neural Field Thermal Tomography: A Differentiable Physics Framework for Non-Destructive Evaluation](https://neurips.cc/virtual/2026/poster/149376) · [arXiv](https://arxiv.org/abs/2603.11045) | Christine Allen-Blanchette (Princeton University) | Poster | 2 | Hard-constrained neural field plus a differentiable implicit heat solver with adjoint gradients for 3D inverse heat conduction. The heat equation is the same parabolic diffusion operator as the diffusion approximation in DOT, so the recipe ports almost line for line. |
| 3 | [When to Align, When to Predict: A Phase Diagram for Multimodal Learning](https://neurips.cc/virtual/2026/poster/149570) · [arXiv](https://arxiv.org/abs/2606.11190) | Randall Balestriero (Brown University Meta FAIR) | Poster | 2 | Phase diagram for when cross-modal alignment (CLIP-style) or cross-modal prediction recovers shared signal under correlated nuisance (Balestriero). Answers the design question for DOT to fMRI before you train anything. |
| 4 | [PosteriorBench: From Point Estimates to Posterior Matching in Evaluating Generative Inverse Solvers](https://neurips.cc/virtual/2026/poster/139158) · [arXiv](https://arxiv.org/abs/2609.20794) | Animashree Anandkumar (Caltech) | Poster, E&D track | 3 | Benchmark that scores generative inverse solvers against reference posteriors from MCMC, including a light-transport task (Anandkumar). The evaluation protocol a diffusion-prior DOT paper would need. |
| 5 | [BrainWorld: Modeling Whole-Brain Functional Dynamics through Predictive 4D fMRI Generation](https://neurips.cc/virtual/2026/poster/155412) | Quanying Liu (Southern University of Science and Technology) | Oral | n/a | Oral. Diffusion model that generates future whole-brain 4D fMRI conditioned on structural MRI and recent connectivity, trained on 22 datasets. |
| 6 | [GAIA: Geometry-Adaptive Operator Learning for Forward and Inverse Problems](https://neurips.cc/virtual/2026/poster/149536) · [arXiv](https://arxiv.org/abs/2607.01128) | Ramani Duraiswami (University of Maryland) | Poster | 2 | Operator learning where input and output live on different domains (boundary to interior), for forward and inverse problems. That is the DOT measurement geometry exactly. |
| 7 | [WASP: Weakly Aligned Spatiotemporal Pairs for Fetal Brain MRI–Ultrasound Learning](https://neurips.cc/virtual/2026/poster/151594) · [arXiv](https://arxiv.org/abs/2610.04601) | Matteo Lenge (Meyer Children's Hospital IRCCS) | Poster | 0 | Fetal brain MRI to ultrasound alignment with no paired scans: entropic optimal transport over gestational age and imaging plane. A template for aligning neonatal DOT to MRI/fMRI without per-subject pairs. |
| 8 | [Semantic-Cortical Components: A Multisubject Coupled Sparse Autoencoder for Interpretable Language Encoding in fMRI](https://neurips.cc/virtual/2026/poster/151712) | Alicia Zeng | Oral | n/a | Oral. A sparse autoencoder trained jointly on LLM activations and six subjects' fMRI gives 50 named semantic-cortical components and keeps 82% of ridge encoding accuracy. |
| 9 | [Platonic Representations in the Human Brain: Unsupervised Recovery of Universal Geometry](https://neurips.cc/virtual/2026/poster/148860) · [arXiv](https://arxiv.org/abs/2605.20496) | Lluís Fuentemilla (Universitat de Barcelona) | Poster | 3 | Subject-specific fMRI embeddings learned from brain data alone align across people by orthogonal rotation, no paired samples. Tests the Platonic idea on brains. |
| 10 | [Boosting Brain-to-Image Decoding with TRIBE v2 Data Augmentation](https://neurips.cc/virtual/2026/poster/154738) · [arXiv](https://arxiv.org/abs/2606.06345) | Jean-Remi King (CNRS) | Poster | 3 | Synthetic fMRI from TRIBE v2 (King lab, Meta) augments small datasets: up to 68% better image retrieval on NSD and BOLD5000. A route around small neonatal datasets. |
| 11 | [BASIL-DCM: Biophysical Amortized Scalable Inference for Latent Dynamic Causal Modeling](https://neurips.cc/virtual/2026/poster/152400) | Adeel Razi (Monash University) | Poster | n/a | Amortized dynamic causal modelling: effective connectivity plus hemodynamic parameters in one forward pass. Relevant because DOT measures the same hemodynamic response. |
| 12 | [Prior as Geometry, Not Generator: Weak-Diffusion Test-Time Reconstruction for Dynamic MRI](https://neurips.cc/virtual/2026/poster/152230) | Zhuo-Xu Cui (Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences, Chinese Academy of Sciences) | Poster | n/a | Pretrained diffusion prior used as geometry, not as a generator, for dynamic MRI. Pairs with ICML's Weak Diffusion Priors (#1 on the ICML list). |
| 13 | [Learning What's Real: Disentangling Signals and Measurement Artifacts in Multi-Sensor Data, with Applications to Astrophysics](https://neurips.cc/virtual/2026/poster/154825) · [arXiv](https://arxiv.org/abs/2604.09787) | Bill Freeman (MIT/Google) | Poster | 2 | Separates the physical signal from instrument-specific artifacts using overlapping observations from two instruments (Bill Freeman). The same structure as one brain seen by DOT and by fMRI. |
| 14 | [Christoffel-DPS: Optimal sensor placement in diffusion posterior sampling for arbitrary distributions](https://neurips.cc/virtual/2026/poster/148240) · [arXiv](https://arxiv.org/abs/2605.06861) | Ben Adcock (Simon Fraser University) | Poster | 1 | Distribution-free optimal sensor placement for diffusion posterior sampling. Maps onto choosing optode layouts for HD-DOT caps. |
| 15 | [Fine-tuning speech models on slow fMRI improves prediction for fast ECoG](https://neurips.cc/virtual/2026/poster/153546) · [arXiv](https://arxiv.org/abs/2605.19224) | Alexander Huth (The University of Texas at Austin) | Poster | 0 | Fine-tuning speech models on slow fMRI improves prediction of fast ECoG (Huth). Evidence that hemodynamic signals can teach models useful for faster modalities. |
| 16 | [Accuracy of Noise Ceiling Estimators for Brain Scores](https://neurips.cc/virtual/2026/poster/154840) · [arXiv](https://arxiv.org/abs/2611.32792) | Johanni Brea (Swiss Federal Institute of Technology Lausanne) | Poster | 0 | Closed-form analysis of four noise-ceiling estimators for brain scores and when each is reliable (EPFL). Needed before reporting any encoding-model ceiling. |
| 17 | [Evaluating Neural Data Tokenizers: A Framework for Assessing Learned Representations of Spiking Activity](https://neurips.cc/virtual/2026/poster/139125) · [arXiv](https://arxiv.org/abs/2611.38540) | Konstantin Willeke (Stanford University) | Oral, E&D track | 0 | Oral, datasets track. Framework for evaluating how neural foundation models tokenize spiking data. The tokenization question carries over to channel-based DOT data. |
| 18 | [Bias, Measurement Error, and Double-Dipping: When Can GNN Convolutions Help Brain Connectome Prediction?](https://neurips.cc/virtual/2026/poster/153204) · [arXiv](https://arxiv.org/abs/2611.10364) | Claire Donnat (University of Chicago) | Poster | 0 | Shows when GNNs on fMRI connectomes beat simple baselines, and how double-dipping inflates results. Check before building graph models on piglet resting-state connectivity. |
| 19 | [LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels](https://neurips.cc/virtual/2026/poster/150076) · [arXiv](https://arxiv.org/abs/2603.19312) | Randall Balestriero (Brown University Meta FAIR) | Poster | 480 | LeWorldModel: first JEPA trained stably end to end from pixels with two loss terms, 15M parameters, one GPU (Balestriero, AMI Labs). The cleanest JEPA baseline to build on. |
| 20 | [FlatClip: Reusing Image Foundation Models for fMRI Representation Learning via Cortical Flatmaps](https://neurips.cc/virtual/2026/poster/152015) · [arXiv](https://arxiv.org/abs/2609.31204) | Quanying Liu (Southern University of Science and Technology) | Poster | 0 | Render cortical activity as flatmaps and read them with a frozen SigLIP2 encoder. NeurIPS counterpart to ICML's flat-map ViTs (#5 there). |

## Brain encoding, decoding and neural foundation models

| Paper | Type | Cites | Why |
|---|---|---|---|
| [MIRAGE: Adaptive Multimodal Gating for Whole-Brain fMRI Encoding](https://neurips.cc/virtual/2026/poster/149712) · [arXiv](https://arxiv.org/abs/2605.29850) | Poster | 8 | Multimodal gating encoding model for whole-brain fMRI (Schrimpf, EPFL). |
| [RABBiT: Rapidly adaptive BOLD foundation model via brain-tuning for accurate zero-shot and few-shot prediction of speech-elicited responses in the brain](https://neurips.cc/virtual/2026/poster/148160) · [arXiv](https://arxiv.org/abs/2607.05171) | Poster | 1 | BOLD foundation model that adapts to new subjects and stimuli zero- and few-shot (Toneva). |
| [MindAlign: Bridging EEG, Vision, and Language for Zero-Shot Visual Decoding](https://neurips.cc/virtual/2026/poster/149255) · [arXiv](https://arxiv.org/abs/2605.24523) | Oral | 3 | Oral. EEG aligned to vision and language for zero-shot visual decoding. |
| [BrainVista: Modeling Naturalistic Brain Dynamics as Multimodal Next-Token Prediction](https://neurips.cc/virtual/2026/poster/153166) · [arXiv](https://arxiv.org/abs/2602.04512) | Poster | 6 | Naturalistic fMRI forecasting as multimodal next-token prediction. |
| [Brain-OF: An Omnifunctional Foundation Model for fMRI, EEG and MEG](https://neurips.cc/virtual/2026/poster/155505) · [arXiv](https://arxiv.org/abs/2602.23410) | Poster | 8 | One foundation model across fMRI, EEG and MEG. The natural place to ask whether DOT can join. |
| [What do EEG Foundation Models Capture from Human Brain Signals?](https://neurips.cc/virtual/2026/poster/150770) · [arXiv](https://arxiv.org/abs/2605.11410) | Spotlight | 8 | Spotlight. Compares EEG foundation model internals with decades of hand-crafted EEG features. |
| [Neural‑Visual Decoding via Cognitive‑guided Adaptive Blurring and Information‑Constrained Alignment](https://neurips.cc/virtual/2026/poster/154463) · [arXiv](https://arxiv.org/abs/2605.16418) | Spotlight | 0 | Spotlight. EEG visual decoding with cognition-guided blurring to match EEG's coarse information. |
| [FETTUCCINE: Fast and efficient brain-to-text decoding on mobile devices](https://neurips.cc/virtual/2026/poster/150728) · [arXiv](https://arxiv.org/abs/2611.18561) | Spotlight | 0 | Spotlight. Brain-to-text decoding small enough for phones (Pandarinath). |
| [A Hierarchical Tokenization Framework for Voxel-Level fMRI Representation Learning](https://neurips.cc/virtual/2026/poster/153906) · [arXiv](https://arxiv.org/abs/2611.11081) | Poster | 0 | Hierarchical tokenization of voxel-level resting-state fMRI from voxel groups to networks (Adeli, Stanford). |
| [FAST-Brain: A Flow-Aligned Spatio-Temporal Surrogate Brain Model](https://neurips.cc/virtual/2026/poster/149330) · [arXiv](https://arxiv.org/abs/2609.34354) | Poster | 0 | Flow-aligned spatiotemporal surrogate model of resting-state fMRI (Hongtu Zhu). |
| [Flow Matching with In-Context Priors for Out-of-Distribution Brain Dynamics](https://neurips.cc/virtual/2026/poster/153623) · [arXiv](https://arxiv.org/abs/2606.11833) | Poster | 2 | Flow matching with in-context priors for generating out-of-distribution brain dynamics. |
| [CORTEG: Foundation Models Enable Cross-Modality Representation Transfer from Scalp to Intracranial Brain Recordings](https://neurips.cc/virtual/2026/poster/154557) · [arXiv](https://arxiv.org/abs/2605.10337) | Poster | 1 | Scalp-EEG foundation models transfer to intracranial ECoG. A cross-modality transfer result. |
| [What Do SAE Features Encode? Evidence from Human Neural Activity](https://neurips.cc/virtual/2026/poster/151242) | Poster | n/a | Tests whether LLM SAE features are meaningful by checking them against human neural activity. |
| [Cephalonauts One: A deep fMRI dataset for decoding naturalistic speech in the human brain](https://neurips.cc/virtual/2026/poster/139123) · [arXiv](https://arxiv.org/abs/2610.03558) | Poster, E&D track | 1 | 30 hours of deep 3T fMRI per subject listening to podcasts. A new open dataset. |
| [Multimodal Foundation Agents Should Use Brain Data as Privileged Supervision](https://neurips.cc/virtual/2026/poster/140083) | Poster, Position track | n/a | Position paper: train multimodal agents with brain recordings as privileged supervision. |

## Inverse problems and diffusion priors

| Paper | Type | Cites | Why |
|---|---|---|---|
| [Exact Posterior Score Estimation for Solving Linear Inverse Problems](https://neurips.cc/virtual/2026/poster/155154) · [arXiv](https://arxiv.org/abs/2606.17048) | Poster | 6 | Exact posterior score for linear inverse problems with diffusion priors, no approximate guidance (Teh). |
| [ReGuidance: Diffusion Steering with Strong Latent Initializations Solves Hard Inverse Problems](https://neurips.cc/virtual/2026/poster/155015) | Poster | n/a | Diffusion steering from strong latent initializations solves hard inverse problems where guidance fails (Sitan Chen). |
| [Align $\&$ Invert: Solving Inverse Problems with Diffusion and Flow-based Models via Representation Alignment](https://neurips.cc/virtual/2026/poster/148851) · [arXiv](https://arxiv.org/abs/2511.16870) | Poster | 0 | Uses representation alignment with self-supervised encoders as the inverse-problem regularizer. |
| [Composing Diffusion Priors with Explicit Physical Context via Generative Gibbs Sampling](https://neurips.cc/virtual/2026/poster/152144) · [arXiv](https://arxiv.org/abs/2605.10642) | Poster | 3 | Composes a pretrained diffusion prior with explicit physical context through Gibbs sampling, training free. |
| [QUTCC: Quantile Uncertainty Training and Conformal Calibration for Imaging Inverse Problems](https://neurips.cc/virtual/2026/poster/150551) · [arXiv](https://arxiv.org/abs/2507.14760) | Poster | 0 | Quantile training plus conformal calibration for pixelwise uncertainty in imaging inverse problems. |
| [Extremely Sparse-View Computed Tomography from 2D Projections via Pose-Aware Diffusion Priors](https://neurips.cc/virtual/2026/poster/153894) · [arXiv](https://arxiv.org/abs/2610.38319) | Poster | 0 | Extremely sparse-view CT from a handful of projections with pose-aware diffusion priors. |
| [GauGal: Gaussian-Galerkin Electromagnetic Inverse Scattering Imaging](https://neurips.cc/virtual/2026/poster/155117) | Poster | n/a | Gaussian-Galerkin method for nonlinear electromagnetic inverse scattering. Close cousin of DOT. |
| [ALETHEIA: A Multi-Frequency Eddy Current Pulsed Thermography Dataset for Neural Operator Learning in Nondestructive Testing](https://neurips.cc/virtual/2026/poster/139797) · [arXiv](https://arxiv.org/abs/2611.11252) | Poster, E&D track | 0 | 3D dataset for neural operators on pulsed thermography inverse problems. A diffusion-type PDE benchmark. |

## Neural operators and physics simulation

| Paper | Type | Cites | Why |
|---|---|---|---|
| [Coarse-to-Fine 3D MRI Reconstruction via Resolution-Agnostic Neural Operators](https://neurips.cc/virtual/2026/poster/151950) · [arXiv](https://arxiv.org/abs/2611.14979) | Poster | 0 | Resolution-agnostic neural operators for full 3D MRI reconstruction (Anandkumar). |
| [Born-Preconditioned Learning for Iterative Neural PDE Solvers](https://neurips.cc/virtual/2026/poster/154120) · [arXiv](https://arxiv.org/abs/2603.18527) | Poster | 1 | Learned preconditioned Born series for wave PDEs. The Born approximation is standard in DOT linearization. |
| [MC^2: Monte Carlo Correction for Fast Elliptic PDE Solving](https://neurips.cc/virtual/2026/poster/151488) · [arXiv](https://arxiv.org/abs/2605.09288) | Poster | 0 | Monte Carlo correction layered on a learned elliptic PDE solver. Relevant to pairing MCX-style Monte Carlo with fast surrogates. |
| [Neural Harmonic Measure Operator](https://neurips.cc/virtual/2026/poster/151113) · [arXiv](https://arxiv.org/abs/2609.35752) | Poster | 1 | Neural operator for the harmonic measure of a domain; solves elliptic problems on variable shapes. |
| [Breakeven complexity: A new perspective on neural partial differential equation solvers](https://neurips.cc/virtual/2026/poster/148644) · [arXiv](https://arxiv.org/abs/2605.15399) | Oral | 1 | Oral. Counts the data, training and inference cost a neural PDE solver must recoup before it beats a numerical solver. Do this sum for an MCX surrogate. |
| [Inverse Modeling of Neural Recordings via Differentiable Biophysical Simulation](https://neurips.cc/virtual/2026/poster/153595) | Poster | n/a | Inverse modelling of neural recordings through a differentiable biophysical simulator. |

## Representation alignment

| Paper | Type | Cites | Why |
|---|---|---|---|
| [Geometry-Aware Similarity Metrics for Neural Representations on Riemannian and Statistical Manifolds](https://neurips.cc/virtual/2026/poster/150840) · [arXiv](https://arxiv.org/abs/2603.28764) | Oral | 6 | Oral. Similarity metrics that compare the intrinsic geometry of representations on manifolds, beyond CKA and RSA. |
| [Displacement Geometry Captures Platonic Shared Reality Across Models and Modalities](https://neurips.cc/virtual/2026/poster/152623) · [arXiv](https://arxiv.org/abs/2609.24209) | Poster | 1 | Measures model convergence through displacement vectors between samples; a tighter test of the Platonic hypothesis. |
| [Binding Multiple Modalities via Multimodal Wasserstein Barycenter](https://neurips.cc/virtual/2026/poster/149098) · [arXiv](https://arxiv.org/abs/2609.33800) | Oral | 5 | Oral. Binds more than two modalities through a Wasserstein barycenter instead of a text anchor. |

## JEPA and world models (ranked separately)

Ranked on its own, because the usefulness score favours transfer to neural data. LeWorldModel (#19 above) leads this group.

| Paper | Type | Cites | Why |
|---|---|---|---|
| [Learn from your own latents and not from tokens: A sample-complexity theory](https://neurips.cc/virtual/2026/poster/151709) · [arXiv](https://arxiv.org/abs/2605.27734) | Poster | 4 | Sample-complexity theory for learning from your own latents, JEPA style, versus tokens (Wyart). |
| [On JEPA Isotropy](https://neurips.cc/virtual/2026/poster/155423) | Poster | n/a | Reduced-rank regression analysis of linear JEPA and when isotropy is optimal. |
| [Contrast encodes inductive bias: separating slow noise from dynamics in predictive representation learning](https://neurips.cc/virtual/2026/poster/149353) · [arXiv](https://arxiv.org/abs/2606.07770) | Poster | 4 | Shows JEPA confuses slowly varying noise with dynamics, and how contrast fixes it (Nemenman). Slow drift is a known problem in optical signals. |
| [Sensorimotor World Models: Perception for Action via Inverse Dynamics](https://neurips.cc/virtual/2026/poster/153770) · [arXiv](https://arxiv.org/abs/2606.20104) | Poster | 25 | Sensorimotor world models that learn latent states through inverse dynamics (Schölkopf). |
| [Reconstruction or Semantics? What Makes a Latent Space Useful for Robotic World Models](https://neurips.cc/virtual/2026/poster/139014) · [arXiv](https://arxiv.org/abs/2605.06388) | Poster, E&D track | 35 | Reconstruction versus semantic latents for robot world models (Chandar, Mila). |
| [Language-Conditioned World Modeling for Visual Navigation](https://neurips.cc/virtual/2026/poster/154464) · [arXiv](https://arxiv.org/abs/2603.26741) | Oral | 22 | Oral. Language-conditioned world model for visual navigation. |
| [Breaking feature collapse in self-supervised time series encoders](https://neurips.cc/virtual/2026/poster/155178) · [arXiv](https://arxiv.org/abs/2611.20981) | Poster | 0 | Diagnoses feature collapse in masked self-supervised time-series encoders and fixes it (Rueckert). |

## RL: exploration, empowerment, control (ranked separately)

Ranked on its own for the same reason: orals first, then closeness to model-based control and intrinsic motivation.

| Paper | Type | Cites | Why |
|---|---|---|---|
| [CIG: Exploration via Conditional Information Gain](https://neurips.cc/virtual/2026/poster/149190) · [arXiv](https://arxiv.org/abs/2605.20878) | Oral | 1 | Oral. Exploration reward from conditional information gain that combines lifelong and episodic novelty. |
| [Emergence of Physical Intelligence via Controllable Information Production](https://neurips.cc/virtual/2026/poster/152582) · [arXiv](https://arxiv.org/abs/2601.22449) | Oral | 2 | Oral. Intrinsic motivation from controllable information production, tied to optimal control. |
| [Unifying Goal-Conditioned RL and Unsupervised Skill Learning via Control-Maximization](https://neurips.cc/virtual/2026/poster/153300) · [arXiv](https://arxiv.org/abs/2605.06145) | Oral | 0 | Oral. Unifies goal-conditioned RL and mutual-information skill learning through control maximization (Eric Schulz). |
| [Can In-Context Learning Support Intrinsic Curiosity?](https://neurips.cc/virtual/2026/poster/151481) · [arXiv](https://arxiv.org/abs/2606.19476) | Oral | 1 | Oral. Whether in-context learning can supply learning-progress curiosity (Lajoie, Mila). |
| [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://neurips.cc/virtual/2026/poster/149922) · [arXiv](https://arxiv.org/abs/2603.16666) | Spotlight | 660 | Spotlight. Asks whether world-action models need to imagine the future at test time. |
| [Flow Matching Reinforcement Learning via SDE Inference](https://neurips.cc/virtual/2026/poster/153016) · [arXiv](https://arxiv.org/abs/2611.40316) | Spotlight | 0 | Spotlight. Flow-matching policies trained by RL through SDE inference. |

## Orals outside your area worth knowing

| Paper | Type | Cites | Why |
|---|---|---|---|
| [Generative Modeling via Drifting](https://neurips.cc/virtual/2026/poster/154240) · [arXiv](https://arxiv.org/abs/2602.04770) | Oral | 168 | Oral. Drifting Models: a new generative framework from Kaiming He's group, one-step generation. |
| [The Dead Salmons of AI Interpretability](https://neurips.cc/virtual/2026/poster/140002) · [arXiv](https://arxiv.org/abs/2512.18792) | Oral, Position track | 20 | Oral, position track. Uses the dead-salmon fMRI study to argue interpretability needs statistical controls. |
| [Learning Reveals Invisible Structure in Low-Rank RNNs](https://neurips.cc/virtual/2026/poster/152289) · [arXiv](https://arxiv.org/abs/2605.04115) | Oral | 2 | Oral. Theory of how learning reshapes low-rank RNNs (Omri Barak). |

## How this list was built

1. Downloaded the official listing and abstracts (`neurips.cc/static/virtual/data/neurips-2026-orals-posters.json`, `...-abstracts.json`) and removed 34 duplicate titles.
2. Same keyword prefilter as the ICML list, plus every oral and spotlight: 3,077 papers.
3. One LLM judge pass gave each a category and a 0 to 5 usefulness score against your profile. 3,070 were scored (7 refused by the model's biosecurity filter). 336 scored 3 or higher.
4. I read about 70 abstracts and ranked by hand: closeness to your DOT and fMRI work first, then oral or spotlight status and citations, then the lab's record.

Limits: ranked from abstracts, not full papers. The judge rewards papers on brain data, so strong general-ML papers score low; the JEPA and RL sections correct for that by hand.


## Appendix: every paper rated useful (score 3 or more), by category


### Brain and neural data (105)

| Paper | Type | Score |
|---|---|---|
| [BrainWorld: Modeling Whole-Brain Functional Dynamics through Predictive 4D fMRI Generation](https://neurips.cc/virtual/2026/poster/155412) | Oral | 5.0 |
| [MindAlign: Bridging EEG, Vision, and Language for Zero-Shot Visual Decoding](https://neurips.cc/virtual/2026/poster/149255) | Oral | 5.0 |
| [Semantic-Cortical Components: A Multisubject Coupled Sparse Autoencoder for Interpretable Language Encoding in fMRI](https://neurips.cc/virtual/2026/poster/151712) | Oral | 5.0 |
| [Neural‑Visual Decoding via Cognitive‑guided Adaptive Blurring and Information‑Constrained Alignment](https://neurips.cc/virtual/2026/poster/154463) | Spotlight | 5.0 |
| [A Confound-Controlled EEG Handwriting Dataset for Foundation Models](https://neurips.cc/virtual/2026/poster/139358) | Poster, E&D track | 5.0 |
| [A Hierarchical Tokenization Framework for Voxel-Level fMRI Representation Learning](https://neurips.cc/virtual/2026/poster/153906) | Poster | 5.0 |
| [AVID: A 5T fMRI Dataset for Benchmarking Auditory-induced Visual Mental Imagery Decoding](https://neurips.cc/virtual/2026/poster/139564) | Poster, E&D track | 5.0 |
| [Accuracy of Noise Ceiling Estimators for Brain Scores](https://neurips.cc/virtual/2026/poster/154840) | Poster | 5.0 |
| [Attention-based Routing for Interpretable Multimodal Brain Encoding](https://neurips.cc/virtual/2026/poster/152519) | Poster | 5.0 |
| [BASIL-DCM: Biophysical Amortized Scalable Inference for Latent Dynamic Causal Modeling](https://neurips.cc/virtual/2026/poster/152400) | Poster | 5.0 |
| [BRIDGE: Brain-Vision Representation Integration through Depth and Granularity Encoding](https://neurips.cc/virtual/2026/poster/155233) | Poster | 5.0 |
| [B[FM]$^2$: Brain Foundation Model via Flow Matching with SplitUNet](https://neurips.cc/virtual/2026/poster/148190) | Poster | 5.0 |
| [Bias, Measurement Error, and Double-Dipping: When Can GNN Convolutions Help Brain Connectome Prediction?](https://neurips.cc/virtual/2026/poster/153204) | Poster | 5.0 |
| [Boosting Brain-to-Image Decoding with TRIBE v2 Data Augmentation](https://neurips.cc/virtual/2026/poster/154738) | Poster | 5.0 |
| [Brain-OF: An Omnifunctional Foundation Model for fMRI, EEG and MEG](https://neurips.cc/virtual/2026/poster/155505) | Poster | 5.0 |
| [BrainCoT: A Multi-Task Zero-Shot Brain Signal Foundation Model with Neurometric-Anchored Chain-of-Thought Reasoning](https://neurips.cc/virtual/2026/poster/155614) | Poster | 5.0 |
| [BrainPro: Process-conditioned Pretraining with Topographic Retrieval for Large EEG Models](https://neurips.cc/virtual/2026/poster/148573) | Poster | 5.0 |
| [BrainVista: Modeling Naturalistic Brain Dynamics as Multimodal Next-Token Prediction](https://neurips.cc/virtual/2026/poster/153166) | Poster | 5.0 |
| [BrainWhisperer: Leveraging Whisper for Speech Decoding in Neuroprosthetics](https://neurips.cc/virtual/2026/poster/155029) | Poster | 5.0 |
| [CLEF: EEG Foundation Models for Learning Clinical Semantics](https://neurips.cc/virtual/2026/poster/148625) | Poster | 5.0 |
| [CORTEG: Foundation Models Enable Cross-Modality Representation Transfer from Scalp to Intracranial Brain Recordings](https://neurips.cc/virtual/2026/poster/154557) | Poster | 5.0 |
| [Cephalonauts One: A deep fMRI dataset for decoding naturalistic speech in the human brain](https://neurips.cc/virtual/2026/poster/139123) | Poster, E&D track | 5.0 |
| [Cortically-Resolved Recurrent Architecture for fMRI](https://neurips.cc/virtual/2026/poster/152414) | Poster | 5.0 |
| [DEFT: Disentanglement-Enhanced Fine-Tuning for EEG Foundation Models](https://neurips.cc/virtual/2026/poster/149268) | Poster | 5.0 |
| [Decide Before You Record: Heterogeneity-Guided Pre-Acquisition Stimulus Selection for Cross-Day Neuroprostheses](https://neurips.cc/virtual/2026/poster/149170) | Poster | 5.0 |
| [Direct Conditioning of Audio Diffusion Transformers on fMRI Reveals Cortical Contributions to Sound Reconstruction](https://neurips.cc/virtual/2026/poster/152995) | Poster | 5.0 |
| [EEG-X: Toward Device-Agnostic and Noise-Robust Foundation Models for EEG](https://neurips.cc/virtual/2026/poster/152276) | Poster | 5.0 |
| [EEGFaceSem: An EEG Benchmark with Paired Generative Latents for Semantic Visual Modeling](https://neurips.cc/virtual/2026/poster/138993) | Poster, E&D track | 5.0 |
| [FAST-Brain: A Flow-Aligned Spatio-Temporal Surrogate Brain Model](https://neurips.cc/virtual/2026/poster/149330) | Poster | 5.0 |
| [Fine-tuning speech models on slow fMRI improves prediction for fast ECoG](https://neurips.cc/virtual/2026/poster/153546) | Poster | 5.0 |
| [FlatClip: Reusing Image Foundation Models for fMRI Representation Learning via Cortical Flatmaps](https://neurips.cc/virtual/2026/poster/152015) | Poster | 5.0 |
| [Flow Matching with In-Context Priors for Out-of-Distribution Brain Dynamics](https://neurips.cc/virtual/2026/poster/153623) | Poster | 5.0 |
| [Improving Neural Decoding Performance for Language BCIs by Explicitly Modeling Context-Induced Noise](https://neurips.cc/virtual/2026/poster/148927) | Poster | 5.0 |
| [L-FAME: Longitudinal Focused Attention Meditation EEG Dataset and Benchmark](https://neurips.cc/virtual/2026/poster/139264) | Poster, E&D track | 5.0 |
| [LAtte: Hyperbolic Lorentz Attention for Joint-Subject EEG Classification](https://neurips.cc/virtual/2026/poster/148511) | Poster | 5.0 |
| [LEAF: Language-EEG Aligned Foundation Model for Brain-Computer Interfaces](https://neurips.cc/virtual/2026/poster/154809) | Poster | 5.0 |
| [LibriBrain100: one hundred hours of broad and deep MEG data for neural speech decoding at scale](https://neurips.cc/virtual/2026/poster/139616) | Poster, E&D track | 5.0 |
| [MAGE: Towards Generalizable Multi-timescale EEG Representations](https://neurips.cc/virtual/2026/poster/151203) | Poster | 5.0 |
| [MENDR: Manifold-Embedded Neural Data Representations for Channel-Agnostic EEG Foundation Modeling](https://neurips.cc/virtual/2026/poster/149502) | Poster | 5.0 |
| [MIRAGE: Adaptive Multimodal Gating for Whole-Brain fMRI Encoding](https://neurips.cc/virtual/2026/poster/149712) | Poster | 5.0 |
| [Mind the Parameters: Lightweight and Efficient Brain Visual Decoding with Shared Tensor Cores](https://neurips.cc/virtual/2026/poster/154012) | Poster | 5.0 |
| [MindShape: Superquadric-Constrained High-Fidelity 3D Reconstruction from fMRI](https://neurips.cc/virtual/2026/poster/149071) | Poster | 5.0 |
| [MindVLM: Neural-Grounded Visual Captioning via Subject-Aware Semantic Evidence Selection](https://neurips.cc/virtual/2026/poster/154514) | Poster | 5.0 |
| [NEvo: Neural-Guided Evolutionary Video Synthesis for Dynamic Visual Selectivity](https://neurips.cc/virtual/2026/poster/148984) | Poster | 5.0 |
| [Neural Signals Generate Clinical Notes in the Wild](https://neurips.cc/virtual/2026/poster/155381) | Poster | 5.0 |
| [Neuro-KE: Knowledge-Guided Interfaces for Semantically Grounded EEG Foundation Models](https://neurips.cc/virtual/2026/poster/153319) | Poster | 5.0 |
| [NeuroAtlas: Benchmarking Foundation Models for Clinical EEG and Brain-Computer Interfaces](https://neurips.cc/virtual/2026/poster/139374) | Poster, E&D track | 5.0 |
| [On Length Bias in EEG-to-Text Decoding](https://neurips.cc/virtual/2026/poster/149964) | Poster | 5.0 |
| [Platonic Representations in the Human Brain: Unsupervised Recovery of Universal Geometry](https://neurips.cc/virtual/2026/poster/148860) | Poster | 5.0 |
| [Prototypes of the Mind: A Unified Framework for Probing the Visual Brain](https://neurips.cc/virtual/2026/poster/153745) | Poster | 5.0 |
| [RABBiT: Rapidly adaptive BOLD foundation model via brain-tuning for accurate zero-shot and few-shot prediction of speech-elicited responses in the brain](https://neurips.cc/virtual/2026/poster/148160) | Poster | 5.0 |
| [Reason to Play: Behavioral and Brain Alignment Between Frontier LRMs and Human Game Learners](https://neurips.cc/virtual/2026/poster/151783) | Poster | 5.0 |
| [Rest-Tuning: Data-Efficient Adaptation of EEG Foundation Models to Individuals via Resting-State Signals](https://neurips.cc/virtual/2026/poster/153812) | Poster | 5.0 |
| [SENSE: Semantic Neural Speech Synthesis from Brain Dynamics via Spatial Graph Encoding](https://neurips.cc/virtual/2026/poster/152876) | Poster | 5.0 |
| [SPERA: Spherical Prior EEG Foundation Model with Geometry- and Frequency-Aware Latent Prediction](https://neurips.cc/virtual/2026/poster/155259) | Poster | 5.0 |
| [Sparse Multimodal Switching State-Space Models for Regime-Dependent Neural Connectivity under Partial Observations](https://neurips.cc/virtual/2026/poster/151057) | Poster | 5.0 |
| [Standing on the Shoulders of Giants: Rethinking EEG Foundation Model Pretraining via Multi-Teacher Distillation](https://neurips.cc/virtual/2026/poster/150310) | Poster | 5.0 |
| [Vibe-Spike: An Energy-Preserving EEG Foundation Model Through the Landscape of Neural Coherence](https://neurips.cc/virtual/2026/poster/154655) | Poster | 5.0 |
| [Voxel as Token: A New Perspective for Zero-shot Cross-subject Vision Decoding](https://neurips.cc/virtual/2026/poster/148747) | Poster | 5.0 |
| [What Do EEG Representations Reveal? Multiview Neural Representations to Demystify the EEG-Visual Alignment](https://neurips.cc/virtual/2026/poster/151889) | Poster | 5.0 |
| [fNIRSAtlas: A Large-Scale Benchmark for Functional Near-Infrared Spectroscopy Classification](https://neurips.cc/virtual/2026/poster/139300) | Poster, E&D track | 5.0 |
| [A multi-scale information geometry reveals the structure of mutual information in neural populations](https://neurips.cc/virtual/2026/poster/154781) | Oral | 4.0 |
| [Evaluating Neural Data Tokenizers: A Framework for Assessing Learned Representations of Spiking Activity](https://neurips.cc/virtual/2026/poster/139125) | Oral, E&D track | 4.0 |
| [Unlocking Volition: Proactive Intention Decoding via Interpretable Graph Learning of Multi-Region ECoG](https://neurips.cc/virtual/2026/poster/153824) | Oral | 4.0 |
| [FETTUCCINE: Fast and efficient brain-to-text decoding on mobile devices](https://neurips.cc/virtual/2026/poster/150728) | Spotlight | 4.0 |
| [BACE: Behavior-Adaptive Connectivity Estimation from Multi-Region Neural Recordings](https://neurips.cc/virtual/2026/poster/151970) | Poster | 4.0 |
| [Brain Economy-Aligned Graph Transformer](https://neurips.cc/virtual/2026/poster/153903) | Poster | 4.0 |
| [Brain2voice 2.0: High-performance voice synthesis brain-computer interface](https://neurips.cc/virtual/2026/poster/148803) | Poster | 4.0 |
| [Connectoformer: Predicting Synaptic Connectivity from Neuron Morphology](https://neurips.cc/virtual/2026/poster/153800) | Poster | 4.0 |
| [ConnectomeBench2: A Unified Benchmark for Automated Connectomic Proofreading](https://neurips.cc/virtual/2026/poster/139242) | Poster, E&D track | 4.0 |
| [DBPS: Doob-Bridge Posterior Sampler with Balanced Endpoint-Population Control for Unpaired Neurodegenerative Pathology Transport](https://neurips.cc/virtual/2026/poster/154080) | Poster | 4.0 |
| [Decomposing the modulation of interactions between neuronal populations](https://neurips.cc/virtual/2026/poster/152282) | Poster | 4.0 |
| [Do Speech BCIs Need Larger Models? Rethinking Neural Decoding beyond Scaling](https://neurips.cc/virtual/2026/poster/154135) | Poster | 4.0 |
| [EEG Benchmarking Needs a Task Specification Layer: NeuroDoc for Rulebook-Guided, Executable Benchmark Construction](https://neurips.cc/virtual/2026/poster/139164) | Poster, E&D track | 4.0 |
| [Efficient Brain-to-Speech Decoding with Fixed-Delay Spiking Neural Networks](https://neurips.cc/virtual/2026/poster/151470) | Poster | 4.0 |
| [Few-Shot Cross-Day Neural Decoding of Attempted Handwriting](https://neurips.cc/virtual/2026/poster/149445) | Poster | 4.0 |
| [HarmonICA: Quasi-Time-Invariant ICA for Motor Unit Decomposition during Dynamic Contractions](https://neurips.cc/virtual/2026/poster/150445) | Poster | 4.0 |
| [Identifying Latent Neural Dynamics with Recognition-Parametrised Gaussian Process Dynamical Systems](https://neurips.cc/virtual/2026/poster/151974) | Poster | 4.0 |
| [Inferring Computational Structure from Neural Recordings with Gain-Modulated Linear Dynamical Systems](https://neurips.cc/virtual/2026/poster/153994) | Poster | 4.0 |
| [Inferring how internal brain state shapes neural responses with state-dependent diffusion models](https://neurips.cc/virtual/2026/poster/149640) | Poster | 4.0 |
| [Information Bottleneck-Guided Adaptive Hypergraph Transformer for Brain Disease Diagnosis](https://neurips.cc/virtual/2026/poster/151673) | Poster | 4.0 |
| [Inverse Modeling of Neural Recordings via Differentiable Biophysical Simulation](https://neurips.cc/virtual/2026/poster/153595) | Poster | 4.0 |
| [LFPformer: Geometry-Aware Self-Supervised Electrophysiology Representation Learning](https://neurips.cc/virtual/2026/poster/150561) | Poster | 4.0 |
| [Learning Interpretable Switching Dynamics in Shared Neural-Behavioral Latent Space](https://neurips.cc/virtual/2026/poster/151607) | Poster | 4.0 |
| [Leveraging unlabelled data for generalizable neural population decoding](https://neurips.cc/virtual/2026/poster/154038) | Poster | 4.0 |
| [MAGNET: Manifold-Aware Graph Diffusion Network for Connectome Generation](https://neurips.cc/virtual/2026/poster/152384) | Poster | 4.0 |
| [Multi-Level Alignment Framework for Long-Term Olfactory Neural Decoding](https://neurips.cc/virtual/2026/poster/155170) | Poster | 4.0 |
| [Neural-Behavioral Representation of Natural Whole-body Movement in Monkeys](https://neurips.cc/virtual/2026/poster/155597) | Poster | 4.0 |
| [Neural-DISCO: Source-Conditioned Counterfactual Editing of Neural Population Activity](https://neurips.cc/virtual/2026/poster/151844) | Poster | 4.0 |
| [NeuralFieldManifold: Uncovering the Manifold Geometry of Local Field Potentials](https://neurips.cc/virtual/2026/poster/155903) | Poster | 4.0 |
| [NeuroHorizon: Long-Horizon Forecasting of Neural Population Activity with Hierarchical Memory](https://neurips.cc/virtual/2026/poster/154599) | Poster | 4.0 |
| [NeuroNTP - A Generalizable Multimodal Foundation Model for Epilepsy](https://neurips.cc/virtual/2026/poster/149129) | Poster | 4.0 |
| [NeuroRVQ: Multi-Scale Biosignal Tokenization for Generative Foundation Models](https://neurips.cc/virtual/2026/poster/149661) | Poster | 4.0 |
| [Neuronal Identity as an Organizational Basis for Analyzing Neural Population Dynamics](https://neurips.cc/virtual/2026/poster/155788) | Poster | 4.0 |
| [Non-Serial Inter-Area Synergy in the Macaque Ventral Stream](https://neurips.cc/virtual/2026/poster/152708) | Poster | 4.0 |
| [Online Bayesian Recalibration of Brain–Computer Interfaces with Language Model Potentials](https://neurips.cc/virtual/2026/poster/151000) | Poster | 4.0 |
| [Orthogonal Sparse Subgraph Alignment for Structure-Function Coupling in Brain Networks](https://neurips.cc/virtual/2026/poster/155965) | Poster | 4.0 |
| [Predicting Only from Selected Evidence: A Tempered Product-of-Experts Bottleneck for Auditable EEG Diagnosis](https://neurips.cc/virtual/2026/poster/150685) | Poster | 4.0 |
| [Predictive Representation Learning for Partially Observed Neural Dynamics](https://neurips.cc/virtual/2026/poster/151732) | Poster | 4.0 |
| [Preferential dynamic modeling with forward-backward smoothing](https://neurips.cc/virtual/2026/poster/148760) | Poster | 4.0 |
| [Prior Text-Informed Gate Attention Framework for Multimodal Psychiatric Disorder Diagnosis](https://neurips.cc/virtual/2026/poster/148532) | Poster | 4.0 |
| [Scaling Neural Motor Decoding via Decoupled Behavioral Pretraining](https://neurips.cc/virtual/2026/poster/153888) | Poster | 4.0 |
| [Semantic-Level Invariant Representation Learning for Cross-Hospital Clinical EEG Modeling](https://neurips.cc/virtual/2026/poster/149980) | Poster | 4.0 |
| [SpikeSSL: A Universal Spike Inference Framework with Dynamics-Informed State-Space Layers](https://neurips.cc/virtual/2026/poster/153966) | Poster | 4.0 |
| [CASL-VAE: Learning Structured Latent Variables from Unpaired Data for Semi-supervised Clustering and Paired Sample Generation](https://neurips.cc/virtual/2026/poster/150313) | Poster | 3.0 |

### Neuro-inspired theory (6)

| Paper | Type | Score |
|---|---|---|
| [Cognitive constraints and thalamocortical architecture explain systematic biases and neural signatures in human hierarchical decision-making](https://neurips.cc/virtual/2026/poster/155926) | Poster | 4.0 |
| [Information-plane dynamics during learning across artificial and biological neural systems](https://neurips.cc/virtual/2026/poster/153429) | Poster | 4.0 |
| [Multimodal Foundation Agents Should Use Brain Data as Privileged Supervision](https://neurips.cc/virtual/2026/poster/140083) | Poster, Position track | 4.0 |
| [Visual Robustness and Neural Alignment in a Shared Foraging Task: The Mouse vs. AI Benchmark](https://neurips.cc/virtual/2026/poster/139189) | Poster, E&D track | 4.0 |
| [Neural population tuning statistics as priors for multitask generalization](https://neurips.cc/virtual/2026/poster/153194) | Oral | 3.0 |
| [Discovering Mechanistic Models of Neural Activity: System Identification in an in Silico Zebrafish](https://neurips.cc/virtual/2026/poster/149717) | Poster | 3.0 |

### Inverse problems and imaging (22)

| Paper | Type | Score |
|---|---|---|
| [3D Fresnel Volumizing for Efficient Implicit Velocity Field Reconstruction](https://neurips.cc/virtual/2026/poster/155228) | Poster | 4.0 |
| [A Principled Self-Referenced Early Stopping Approach for Deep Image Prior](https://neurips.cc/virtual/2026/poster/151448) | Poster | 4.0 |
| [Coarse-to-Fine 3D MRI Reconstruction via Resolution-Agnostic Neural Operators](https://neurips.cc/virtual/2026/poster/151950) | Poster | 4.0 |
| [GauGal: Gaussian-Galerkin Electromagnetic Inverse Scattering Imaging](https://neurips.cc/virtual/2026/poster/155117) | Poster | 4.0 |
| [MosaicMRI: A Diverse Dataset and Benchmark for Raw Musculoskeletal MRI](https://neurips.cc/virtual/2026/poster/139818) | Poster, E&D track | 4.0 |
| [Neural Field Thermal Tomography: A Differentiable Physics Framework for Non-Destructive Evaluation](https://neurips.cc/virtual/2026/poster/149376) | Poster | 4.0 |
| [i-DEQ: A stable inertial Deep Equilibrium model for image restoration](https://neurips.cc/virtual/2026/poster/150886) | Poster | 4.0 |
| [Polar Transformers: $SO(2)^K$-Equivariant Angular Attention for Cryo-EM Image-Set Processing](https://neurips.cc/virtual/2026/poster/156031) | Oral | 3.0 |
| [Reconstructing the Vocal Tract with Differentiable Acoustic Simulation](https://neurips.cc/virtual/2026/poster/151084) | Spotlight | 3.0 |
| [AET-Bench: Pixel-Accurate Atomic Tomography Is Not Atom-Accurate](https://neurips.cc/virtual/2026/poster/139587) | Poster, E&D track | 3.0 |
| [Active Learning for Conditional Generative Compressed Sensing](https://neurips.cc/virtual/2026/poster/149778) | Poster | 3.0 |
| [CHASM: Cross-frequency Harmonized Axis-Separable Mixing for Spectral Token Operators](https://neurips.cc/virtual/2026/poster/148306) | Poster | 3.0 |
| [CryoGeo: Latent Pose Equivariance for Amortized Ab Initio Cryo-EM Reconstruction](https://neurips.cc/virtual/2026/poster/149543) | Poster | 3.0 |
| [Learning inexact alternating minimization for convex problems with quadratic coupling](https://neurips.cc/virtual/2026/poster/150173) | Poster | 3.0 |
| [Manifold Prior Guided Deep Unfolding for Hyperspectral Image Reconstruction](https://neurips.cc/virtual/2026/poster/154416) | Poster | 3.0 |
| [Moray: Spectrally Parameterized Neural Inverse Reconstruction](https://neurips.cc/virtual/2026/poster/150852) | Poster | 3.0 |
| [Oracle Supervision Transfers for Hyperparameter Prediction in Model-Based Image Denoising](https://neurips.cc/virtual/2026/poster/148723) | Poster | 3.0 |
| [PIU-CR: Physics-Informed Deep Unfolding Network with SAR-Optical Image Fusion for Cloud Removal](https://neurips.cc/virtual/2026/poster/148379) | Poster | 3.0 |
| [SP$^3$: Spherical Priors for Plug-and-Play Restoration](https://neurips.cc/virtual/2026/poster/154253) | Poster | 3.0 |
| [Sliced Wasserstein Meets Quantum Optics:  Provable Wavefunction Tomography with Scarce Noisy Measurements](https://neurips.cc/virtual/2026/poster/152892) | Poster | 3.0 |
| [Sparse blind deconvolution via thresholded Wirtinger flow](https://neurips.cc/virtual/2026/poster/152549) | Poster | 3.0 |
| [VVTRec: Radio Interferometric Reconstruction through Visual and Textual Modality Enrichment](https://neurips.cc/virtual/2026/poster/152911) | Poster | 3.0 |

### Diffusion priors and guidance (58)

| Paper | Type | Score |
|---|---|---|
| [Extremely Sparse-View Computed Tomography from 2D Projections via Pose-Aware Diffusion Priors](https://neurips.cc/virtual/2026/poster/153894) | Poster | 4.0 |
| [Learning Motion-Appearance Coupling Priors for Solving Video Inverse Problems](https://neurips.cc/virtual/2026/poster/149636) | Poster | 4.0 |
| [MiCo: Microstructure-Consistent Flow Matching for Diffusion MRI Angular Super-Resolution](https://neurips.cc/virtual/2026/poster/148957) | Poster | 4.0 |
| [Multi-Bridge Denoising Diffusion Probabilistic Models](https://neurips.cc/virtual/2026/poster/149159) | Poster | 4.0 |
| [PosteriorBench: From Point Estimates to Posterior Matching in Evaluating Generative Inverse Solvers](https://neurips.cc/virtual/2026/poster/139158) | Poster, E&D track | 4.0 |
| [Prior as Geometry, Not Generator: Weak-Diffusion Test-Time Reconstruction for Dynamic MRI](https://neurips.cc/virtual/2026/poster/152230) | Poster | 4.0 |
| [Accelerating Video Inverse Problem Solvers with Autoregressive Diffusion Models](https://neurips.cc/virtual/2026/poster/151472) | Poster | 3.0 |
| [Acoustic Inverse Rendering for Room Reconstruction](https://neurips.cc/virtual/2026/poster/148227) | Poster | 3.0 |
| [Align $\&$ Invert: Solving Inverse Problems with Diffusion and Flow-based Models via Representation Alignment](https://neurips.cc/virtual/2026/poster/148851) | Poster | 3.0 |
| [Amortized Guidance for Image Inpainting with Pretrained Diffusion Models](https://neurips.cc/virtual/2026/poster/152907) | Poster | 3.0 |
| [Analyzing and Guiding Zero-Shot Posterior Sampling in Diffusion Models](https://neurips.cc/virtual/2026/poster/148817) | Poster | 3.0 |
| [Anchored Inertial Proposals with Objective Verification for Diffusion-Prior Inverse Problems](https://neurips.cc/virtual/2026/poster/155032) | Poster | 3.0 |
| [Beyond MMSE: Enhancing PnP Restoration with ProxiMAP](https://neurips.cc/virtual/2026/poster/151995) | Poster | 3.0 |
| [Beyond Single-Shot Conditioning: Test-Time Condition Refinement for Diffusion-Based Image Restoration](https://neurips.cc/virtual/2026/poster/153799) | Poster | 3.0 |
| [BridgeTwist: Twisting Schrödinger Bridges for Training-Free Conditional Sampling](https://neurips.cc/virtual/2026/poster/151085) | Poster | 3.0 |
| [BuresTomFlow: Bures-Geometric Flow Matching for Posterior Quantum Tomography](https://neurips.cc/virtual/2026/poster/148329) | Poster | 3.0 |
| [Christoffel-DPS: Optimal sensor placement in diffusion posterior sampling for arbitrary distributions](https://neurips.cc/virtual/2026/poster/148240) | Poster | 3.0 |
| [Closing the Loop: Co-Evolving EM for Irregular Time Series Generation in Lifted Representations](https://neurips.cc/virtual/2026/poster/155475) | Poster | 3.0 |
| [Composing Diffusion Priors with Explicit Physical Context via Generative Gibbs Sampling](https://neurips.cc/virtual/2026/poster/152144) | Poster | 3.0 |
| [Conditioning Gaussian Processes on Almost Anything](https://neurips.cc/virtual/2026/poster/155789) | Poster | 3.0 |
| [Consistency Regularised Gradient Flows for Inverse Problems](https://neurips.cc/virtual/2026/poster/154153) | Poster | 3.0 |
| [Coupled Guidance for Flow Matching](https://neurips.cc/virtual/2026/poster/153836) | Poster | 3.0 |
| [Discrete-Diffusion Posterior Sampling with Langevin-Inspired Proposals](https://neurips.cc/virtual/2026/poster/154362) | Poster | 3.0 |
| [ESS-Flow: Training-free guidance as Bayesian inference in source space](https://neurips.cc/virtual/2026/poster/149338) | Poster | 3.0 |
| [Empirical Bayes Flow Matching for Continuous Cryo-EM Heterogeneity](https://neurips.cc/virtual/2026/poster/151539) | Poster | 3.0 |
| [Energy-Guided Transport for Projection-Free Physics-Informed Flow Matching](https://neurips.cc/virtual/2026/poster/154978) | Poster | 3.0 |
| [Exact Posterior Score Estimation for Solving Linear Inverse Problems](https://neurips.cc/virtual/2026/poster/155154) | Poster | 3.0 |
| [FLINT: Coupling Proximal Initialization and Bounded Stochasticity for Flow-Matching Inverse Problems](https://neurips.cc/virtual/2026/poster/149594) | Poster | 3.0 |
| [Flow Annealing Posterior Sampling for Function-Space Regression and Inverse Problems](https://neurips.cc/virtual/2026/poster/148653) | Poster | 3.0 |
| [Flow Map Denoisers: Traversing the Distortion-Perception Plane for Inverse Problems](https://neurips.cc/virtual/2026/poster/154398) | Poster | 3.0 |
| [FluxFlow: Conservative Flow-Matching for Astronomical Image Super-Resolution](https://neurips.cc/virtual/2026/poster/151841) | Poster | 3.0 |
| [GCD: GCM-consistent Diffusion for Zero-shot Downscaling across Heterogeneous GCMs](https://neurips.cc/virtual/2026/poster/152070) | Poster | 3.0 |
| [Hierarchical Variational Policies for Reward-Guided Diffusion](https://neurips.cc/virtual/2026/poster/154863) | Poster | 3.0 |
| [Improving Diffusion Posterior Samplers with Lagged Temporal Corrections for Image Restoration](https://neurips.cc/virtual/2026/poster/151348) | Poster | 3.0 |
| [Inference-Time Search Using Side Information for Diffusion-Based Image Reconstruction](https://neurips.cc/virtual/2026/poster/148360) | Poster | 3.0 |
| [Learning to Assimilate: Amortized Control for Autoregressive Diffusion](https://neurips.cc/virtual/2026/poster/152028) | Poster | 3.0 |
| [Metric Depth Estimation from Arbitrarily Degraded Low-Resolution Depth Prompts](https://neurips.cc/virtual/2026/poster/153483) | Poster | 3.0 |
| [Multilevel and Sequential Monte Carlo for Training-Free Diffusion Guidance](https://neurips.cc/virtual/2026/poster/152830) | Poster | 3.0 |
| [Noise-Level KL Rates for Multi-Marginal Schrödinger Bridge Surrogates](https://neurips.cc/virtual/2026/poster/150634) | Poster | 3.0 |
| [Outlier-robust Diffusion Posterior Sampling for Bayesian Inverse Problems](https://neurips.cc/virtual/2026/poster/151516) | Poster | 3.0 |
| [Plug-and-Play ADMM for Inverse Problems with Flow Matching Denoiser](https://neurips.cc/virtual/2026/poster/153344) | Poster | 3.0 |
| [Posterior Alternative Calibration in Ambiguous Inverse Problems](https://neurips.cc/virtual/2026/poster/154341) | Poster | 3.0 |
| [Predict-Project-Renoise: Sampling Diffusion Models under Hard Constraints](https://neurips.cc/virtual/2026/poster/156090) | Poster | 3.0 |
| [Principled Design of Diffusion-based Optimizers for Inverse Problems](https://neurips.cc/virtual/2026/poster/154746) | Poster | 3.0 |
| [ReGuidance: Diffusion Steering with Strong Latent Initializations Solves Hard Inverse Problems](https://neurips.cc/virtual/2026/poster/155015) | Poster | 3.0 |
| [Recovery Guarantees for Posterior Sampling of One-Bit Compressed Sensing](https://neurips.cc/virtual/2026/poster/154213) | Poster | 3.0 |
| [Rethinking Forward Processes for Score-Based Nonlinear Data Assimilation in High Dimensions](https://neurips.cc/virtual/2026/poster/149083) | Poster | 3.0 |
| [Robust Inference-Time Steering of Protein Diffusion Models via Embedding Optimization](https://neurips.cc/virtual/2026/poster/154445) | Poster | 3.0 |
| [Slowly Annealed Langevin Dynamics: Theory and Applications to Training-Free Guided Generation](https://neurips.cc/virtual/2026/poster/155034) | Poster | 3.0 |
| [Sparsely-Supervised Data Assimilation via Physics-Informed Schrödinger Bridge](https://neurips.cc/virtual/2026/poster/155316) | Poster | 3.0 |
| [StainNFT: Curriculum-Gated Multi-Reward Post-Training for Pathology-Faithful Virtual Staining](https://neurips.cc/virtual/2026/poster/155130) | Poster | 3.0 |
| [Surjective Pseudo-Invertible Neural Networks](https://neurips.cc/virtual/2026/poster/148844) | Poster | 3.0 |
| [Tempered Guided Diffusion](https://neurips.cc/virtual/2026/poster/154179) | Poster | 3.0 |
| [Test-Time Sequential Steering of Diffusion Models via Preconditioned Crank-Nicolson](https://neurips.cc/virtual/2026/poster/153197) | Poster | 3.0 |
| [Test-time Scaling of Diffusions with Flow Maps](https://neurips.cc/virtual/2026/poster/154289) | Poster | 3.0 |
| [Tunable Latent Generative Priors for Compressed Sensing and Inverse Problems](https://neurips.cc/virtual/2026/poster/149979) | Poster | 3.0 |
| [When Latents Forget Pixels: Restoring Fidelity in Diffusion Transformer Super-Resolution](https://neurips.cc/virtual/2026/poster/155544) | Poster | 3.0 |
| [Zero-Shot Burst Restoration via Diffusion MAP Inference with Poisson-Gaussian Noise Likelihood](https://neurips.cc/virtual/2026/poster/155255) | Poster | 3.0 |

### Generative modeling (2)

| Paper | Type | Score |
|---|---|---|
| [FLUX: Geometry-Aware Longitudinal Flow Matching with Mixture of Experts](https://neurips.cc/virtual/2026/poster/154945) | Poster | 4.0 |
| [Scaling Generative Foundation Models for Chest Radiography with Rectified Flow Transformers](https://neurips.cc/virtual/2026/poster/154104) | Poster | 3.0 |

### Neural operators and PDEs (43)

| Paper | Type | Score |
|---|---|---|
| [Capturing Membrane Dynamics and Spike Timing of Human Neurons at Scale using Neural Operators](https://neurips.cc/virtual/2026/poster/149091) | Poster | 4.0 |
| [GAIA: Geometry-Adaptive Operator Learning for Forward and Inverse Problems](https://neurips.cc/virtual/2026/poster/149536) | Poster | 4.0 |
| [Breakeven complexity: A new perspective on neural partial differential equation solvers](https://neurips.cc/virtual/2026/poster/148644) | Oral | 3.0 |
| [Fast Reconstruction of Exact Maxwell Dynamics from Sparse Data](https://neurips.cc/virtual/2026/poster/148197) | Spotlight | 3.0 |
| [ALETHEIA: A Multi-Frequency Eddy Current Pulsed Thermography Dataset for Neural Operator Learning in Nondestructive Testing](https://neurips.cc/virtual/2026/poster/139797) | Poster, E&D track | 3.0 |
| [Adaptive Coordinate Transforms for Neural Operators](https://neurips.cc/virtual/2026/poster/156121) | Poster | 3.0 |
| [Adaptive multiscale operator correction via learned spectral subspace and physics-informed optimization.](https://neurips.cc/virtual/2026/poster/149265) | Poster | 3.0 |
| [Architecture-Embedded Physics Priors for Mitigating Spectral Bias in Physics-Informed Neural Networks](https://neurips.cc/virtual/2026/poster/150185) | Poster | 3.0 |
| [Born-Preconditioned Learning for Iterative Neural PDE Solvers](https://neurips.cc/virtual/2026/poster/154120) | Poster | 3.0 |
| [Compute-optimal data scaling for neural surrogates via multi-fidelity training](https://neurips.cc/virtual/2026/poster/151246) | Poster | 3.0 |
| [Derivative-Informed Training of Neural Operators On-the-Fly via Sketched Tangent Consistency](https://neurips.cc/virtual/2026/poster/152655) | Poster | 3.0 |
| [Efficient Generative Transformer Operators for Million-Point PDEs](https://neurips.cc/virtual/2026/poster/153950) | Poster | 3.0 |
| [Energy-Based Operator Learning in Function Space](https://neurips.cc/virtual/2026/poster/153867) | Poster | 3.0 |
| [GEMS-3D: A Large-Scale 3D Gravity, Electrical, Magnetic, and Seismic Earth Simulation Dataset for Multimodal Geophysical Learning](https://neurips.cc/virtual/2026/poster/139492) | Poster, E&D track | 3.0 |
| [GIST: Gauge-Invariant Spectral Transformers for Scalable Graph Neural Operators](https://neurips.cc/virtual/2026/poster/152787) | Poster | 3.0 |
| [Geometry Meets Physics: Data-Efficient Pre-Training for Unstructured Neural PDE Solvers](https://neurips.cc/virtual/2026/poster/150238) | Poster | 3.0 |
| [Geometry-Aware Post-Hoc Uncertainty Quantification in Operator Learning](https://neurips.cc/virtual/2026/poster/153317) | Poster | 3.0 |
| [Hybrid Neural World Models for Physical Dynamics](https://neurips.cc/virtual/2026/poster/148875) | Poster | 3.0 |
| [In-Context Multi-Operator Learning with DeepOSets](https://neurips.cc/virtual/2026/poster/154682) | Poster | 3.0 |
| [Independent Latents, Robust Neural Operators](https://neurips.cc/virtual/2026/poster/148392) | Poster | 3.0 |
| [Inpainting physics: self-supervised learning for context-driven fluid simulation](https://neurips.cc/virtual/2026/poster/155045) | Poster | 3.0 |
| [KerONet: Rethinking Cross-Attention for Physics-Informed Operator Learning](https://neurips.cc/virtual/2026/poster/150115) | Poster | 3.0 |
| [Learning Event-to-Field Operators with Query-Time Aggregation](https://neurips.cc/virtual/2026/poster/155189) | Poster | 3.0 |
| [MC^2: Monte Carlo Correction for Fast Elliptic PDE Solving](https://neurips.cc/virtual/2026/poster/151488) | Poster | 3.0 |
| [Mesh-Free Convolution: Learned Spectral Attenuation and Transport](https://neurips.cc/virtual/2026/poster/152800) | Poster | 3.0 |
| [Mollifier Layers: Enabling Efficient High-Order Derivatives in Inverse PDE Learning](https://neurips.cc/virtual/2026/poster/156782) | Poster, Journal track | 3.0 |
| [Neural Harmonic Measure Operator](https://neurips.cc/virtual/2026/poster/151113) | Poster | 3.0 |
| [Newton-PINet: A fast physics-informed neural network with Newton linearization for meta-learning nonlinear PDEs](https://neurips.cc/virtual/2026/poster/148607) | Poster | 3.0 |
| [PDE-PFN: Prior-Data Fitted Neural PDE Solver](https://neurips.cc/virtual/2026/poster/155714) | Poster | 3.0 |
| [PhysGuard: Fisher-Guided Gradient Projection for Sim-to-Real Neural PDE Surrogates](https://neurips.cc/virtual/2026/poster/148249) | Poster | 3.0 |
| [Physics-Informed Functional Tucker Method with RKHS Factors for Sparse Spatiotemporal Reconstruction](https://neurips.cc/virtual/2026/poster/152965) | Poster | 3.0 |
| [Physics-Unrolled Neural Operator for Accelerating High-Fidelity Wireless Ray Tracing](https://neurips.cc/virtual/2026/poster/156055) | Poster | 3.0 |
| [Posterior-First Neural PDE Simulation: Inferring What Downstream Tasks Need from a Single Field](https://neurips.cc/virtual/2026/poster/155188) | Poster | 3.0 |
| [Reformulating Neural Operators in $d+1$ Dimensions for Embedding Evolution](https://neurips.cc/virtual/2026/poster/149558) | Poster | 3.0 |
| [Rethinking Attention in Depth for Operator Learning](https://neurips.cc/virtual/2026/poster/150899) | Poster | 3.0 |
| [SBNO : Schrödinger Bridge Neural Operator for the Forward and Inverse Problems under Missing Information](https://neurips.cc/virtual/2026/poster/150696) | Poster | 3.0 |
| [Solver-as-Teacher: Solver-Guided On-Policy Post-Training Framework for PDE Foundation Models](https://neurips.cc/virtual/2026/poster/151443) | Poster | 3.0 |
| [TENG-BC: Time-Evolving Natural Gradient for High-Accuracy Neural PDE Solvers with General Boundary Conditions](https://neurips.cc/virtual/2026/poster/151664) | Poster | 3.0 |
| [Tadpole: Autoencoders as Foundation Models for 3D PDEs with Online Learning](https://neurips.cc/virtual/2026/poster/149126) | Poster | 3.0 |
| [The Alternation Depth Principle for Neural Operator Design](https://neurips.cc/virtual/2026/poster/150135) | Poster | 3.0 |
| [Transferable, Time-Parallel Graph Dynamics via Space-Time Factorization](https://neurips.cc/virtual/2026/poster/149253) | Poster | 3.0 |
| [Transolver-GMsFEM: A Hybrid Framework for High-Contrast Multiscale PDEs on Irregular Grids](https://neurips.cc/virtual/2026/poster/155288) | Poster | 3.0 |
| [Ultra Fast PDE Solving via Physics Guided Few-step Diffusion](https://neurips.cc/virtual/2026/poster/151853) | Poster | 3.0 |

### Medical imaging (60)

| Paper | Type | Score |
|---|---|---|
| [A Scientific Claim Stability Framework for Evaluating MRI Morphometry Pipelines](https://neurips.cc/virtual/2026/poster/139330) | Poster, E&D track | 4.0 |
| [A Steerable Deep Network for Model-Free Diffusion MRI Registration](https://neurips.cc/virtual/2026/poster/156020) | Poster | 4.0 |
| [AnaDiffusion: Anatomically Compositional Latent Diffusion for Controllable 3D Brain MRI Generation](https://neurips.cc/virtual/2026/poster/150996) | Poster | 4.0 |
| [Anatomy-Activated Mixture-of-Experts for 3D Medical Vision-Language Pre-training](https://neurips.cc/virtual/2026/poster/151182) | Poster | 4.0 |
| [Anatomy-Preserving Unpaired Medical Image Translation via Shared Latent Anchoring](https://neurips.cc/virtual/2026/poster/154881) | Poster | 4.0 |
| [Anatomy-aware Spatio-Temporal Modeling for Echocardiography Segmentation](https://neurips.cc/virtual/2026/poster/155842) | Poster | 4.0 |
| [Beyond Stabilization: Dual-EMA Teachers for Global–Local Semantic Learning in Semi-Supervised Medical Image Segmentation](https://neurips.cc/virtual/2026/poster/153534) | Poster | 4.0 |
| [BrainTRACE: Tracing Longitudinal, Multimodal, and Volumetric Evidence in Brain MRI Clinical Reasoning](https://neurips.cc/virtual/2026/poster/139162) | Poster, E&D track | 4.0 |
| [CT-Lesion: A Multi-Region CT Dataset for Co-existing Lesion Segmentation and Detection](https://neurips.cc/virtual/2026/poster/139728) | Poster, E&D track | 4.0 |
| [CycleSpectra: Cyclic Motion Spectra for Phase-Queryable 4D Cardiac Reconstruction](https://neurips.cc/virtual/2026/poster/152695) | Poster | 4.0 |
| [Different Models, Shared Failures: Auditing Frozen-Encoder Pools for Medical Segmentation](https://neurips.cc/virtual/2026/poster/138982) | Poster, E&D track | 4.0 |
| [Echo-SAM: Zero-Shot Learning of Unseen Structures via Medical Knowledge Graph Grounding](https://neurips.cc/virtual/2026/poster/152656) | Poster | 4.0 |
| [EchoXFlow: A Beamspace Echocardiography Dataset for Cardiac Motion, Flow, and Function](https://neurips.cc/virtual/2026/poster/139612) | Poster, E&D track | 4.0 |
| [Efficient Factorized Volume Synthesis with Lifted Inter-Slice Feature Trajectories](https://neurips.cc/virtual/2026/poster/149185) | Poster | 4.0 |
| [FinAl: Fine-grained Alignment for Detail-Preserving Medical Vision-Language Pretraining](https://neurips.cc/virtual/2026/poster/152146) | Poster | 4.0 |
| [Fourier Contour Learning for Efficient and Traceable Cardiac MRI Quantification](https://neurips.cc/virtual/2026/poster/153442) | Poster | 4.0 |
| [GRAPE: Graph-Augmented Prototype Explanations for Interactive Medical Image Diagnosis](https://neurips.cc/virtual/2026/poster/150019) | Poster | 4.0 |
| [Glance Before You Tell: Anomaly-Guided 3D Radiology Report Generation with Heat-Conduction Slice Encoders](https://neurips.cc/virtual/2026/poster/149584) | Poster | 4.0 |
| [Knowledge Transfer Scaling Laws for 3D Medical Imaging](https://neurips.cc/virtual/2026/poster/149904) | Poster | 4.0 |
| [LARGO: Low-Rank Hypernetwork for Handling Missing Modalities](https://neurips.cc/virtual/2026/poster/149154) | Poster | 4.0 |
| [MID: Mask-Image Distributional Divergence for Evaluating Medical Image Segmentation](https://neurips.cc/virtual/2026/poster/152974) | Poster | 4.0 |
| [Magnetic Resonance Unpaired Image Translation with Pseudometric Schrödinger Bridges](https://neurips.cc/virtual/2026/poster/152653) | Poster | 4.0 |
| [MedVTok: A General-Purpose Medical Visual Tokenizer](https://neurips.cc/virtual/2026/poster/152136) | Poster | 4.0 |
| [Not All Spines Are Created Equal: How CT Segmenters Fail on Lumbosacral Transitional Vertebrae](https://neurips.cc/virtual/2026/poster/139654) | Poster, E&D track | 4.0 |
| [OpenBrain: An Auditable Generated-Label Release for Whole-Brain MRI Parcellation](https://neurips.cc/virtual/2026/poster/139232) | Poster, E&D track | 4.0 |
| [Pan-FM: A Pan-Organ Foundation Model with Saliency-Guided Masking for Missing Robustness](https://neurips.cc/virtual/2026/poster/154817) | Poster | 4.0 |
| [Parametric Meets Non-parametric: Bridging Dual Prediction Spaces for Semi-supervised Medical Image Segmentation](https://neurips.cc/virtual/2026/poster/152318) | Poster | 4.0 |
| [Pro-$t$-VaDE: Robust Prototype Discovery via Closed-Form Student-$t$ Variational Deep Embedding](https://neurips.cc/virtual/2026/poster/151640) | Poster | 4.0 |
| [Progressive Signal Calibration for Medical Image Segmentation: Diagnosing and Correcting Structural Misalignment in Training Signals](https://neurips.cc/virtual/2026/poster/150045) | Poster | 4.0 |
| [REFORM-3D: A Representation-Centric Evaluation Framework for 3D Medical Vision Foundation Models](https://neurips.cc/virtual/2026/poster/139603) | Poster, E&D track | 4.0 |
| [RadOmni: Advancing Foundation Model for Non-contrast CT with Omni Radiology Knowledge](https://neurips.cc/virtual/2026/poster/149480) | Poster | 4.0 |
| [Reinforcement learning enhanced flow matching for reference-based tumor generation on unpaired CT images](https://neurips.cc/virtual/2026/poster/148223) | Poster | 4.0 |
| [ResFusion: Medical Image Fusion Driven by Implicit-Forward Diffusion and Time-aware Joint Optimization](https://neurips.cc/virtual/2026/poster/152030) | Poster | 4.0 |
| [Rethinking CT Synthesis through Semantics-Structure Alignment](https://neurips.cc/virtual/2026/poster/155079) | Poster | 4.0 |
| [SOAR: Semantic Organ-Aware Pretraining for 3D CT Image Understanding](https://neurips.cc/virtual/2026/poster/148421) | Poster | 4.0 |
| [SliceWorld: A Predictive and Controllable World-State Model for CT Report Generation](https://neurips.cc/virtual/2026/poster/150217) | Poster | 4.0 |
| [SphereFlow: Missing Modality Imputation via Geometric Transport on Hypersphere](https://neurips.cc/virtual/2026/poster/151633) | Poster | 4.0 |
| [Structure and Semantic-Guided Closed-Loop Medical Image Anomaly Detection via Multi-Agent Collaboration](https://neurips.cc/virtual/2026/poster/153376) | Poster | 4.0 |
| [Text-Guided Medical Image Segmentation via Residual Aggregation and Dense Alignment Representations](https://neurips.cc/virtual/2026/poster/150034) | Poster | 4.0 |
| [U-Bench: A Comprehensive Understanding of U-Net through 100-Variant Benchmarking](https://neurips.cc/virtual/2026/poster/138939) | Poster, E&D track | 4.0 |
| [UltraVoxelGS: Voxel-First Feed-Forward Gaussian Splatting for 3D Ultrasound Reconstruction](https://neurips.cc/virtual/2026/poster/153643) | Poster | 4.0 |
| [Uncertainty Estimation for Pretrained Medical Image Registration Models via Transformation Equivariance](https://neurips.cc/virtual/2026/poster/148713) | Poster | 4.0 |
| [UniPro: Unified Multi-Mode Medical Image Segmentation from 2D Images to 3D Volumes via Propagation](https://neurips.cc/virtual/2026/poster/154671) | Poster | 4.0 |
| [Variational Wasserstein Model on Riemannian Manifolds for Image Segmentation](https://neurips.cc/virtual/2026/poster/148294) | Poster | 4.0 |
| [What, Where, and Boundary: Hierarchical Cognitive Decomposition for Echocardiography Video Segmentation](https://neurips.cc/virtual/2026/poster/151545) | Poster | 4.0 |
| [Where to Look Matters: Rethinking Sub-Volume Sampling in 3D Medical Self-supervised Learning](https://neurips.cc/virtual/2026/poster/150657) | Poster | 4.0 |
| [Why Invariance is Not Enough for Biomedical Domain Generalization and How to Fix It](https://neurips.cc/virtual/2026/poster/150548) | Poster | 4.0 |
| [3DABSeg: Adaptive 3D Ankle Bone Segmentation with Multiscale Feature Fusion Mixture-of-Experts](https://neurips.cc/virtual/2026/poster/151779) | Poster | 3.0 |
| [Augmented Equivariant Mesh Networks for Anatomical Segmentation](https://neurips.cc/virtual/2026/poster/153175) | Poster | 3.0 |
| [BAPM: Boundary-Aware Prompt Mining for Training-Free Few-Shot Medical Image Segmentation](https://neurips.cc/virtual/2026/poster/155064) | Poster | 3.0 |
| [Biomedical Acquisition-induced Style Shifts as Mixture Shifts: Style-aware Mixture-of-Experts Multimodal Prompt Learning](https://neurips.cc/virtual/2026/poster/152391) | Poster | 3.0 |
| [BrainEM: A Large-Scale and Diverse Benchmark for EM Neuron Segmentation in Connectomics](https://neurips.cc/virtual/2026/poster/139121) | Poster, E&D track | 3.0 |
| [CORAL: A Benchmark for Structure-aware and Brain-wide Neuron Reconstruction in Light Microscopy](https://neurips.cc/virtual/2026/poster/139515) | Poster, E&D track | 3.0 |
| [Dynamic Representation Modeling for Federated Medical Image Domain Generalization](https://neurips.cc/virtual/2026/poster/154596) | Poster | 3.0 |
| [Focus, Align, and Diffuse: Time-Series-Aware Keyframe Diffusion for Cardiac Dynamic Synthesis from Sparse Observations](https://neurips.cc/virtual/2026/poster/149269) | Poster | 3.0 |
| [GLINT: Sparsely Gated Vision-Language Alignment for Fine-Grained Radiology Representations](https://neurips.cc/virtual/2026/poster/154081) | Poster | 3.0 |
| [Geometry Matters in Packed 3D Attention](https://neurips.cc/virtual/2026/poster/149667) | Poster | 3.0 |
| [Joint EM Image Super-Resolution and Segmentation with Semantic and Structural Priors](https://neurips.cc/virtual/2026/poster/155136) | Poster | 3.0 |
| [MedFlowSeg: Flow Matching for Medical Image Segmentation with Frequency-Aware Attention](https://neurips.cc/virtual/2026/poster/151266) | Poster | 3.0 |
| [Rethinking Contrastive Targets in Radiology Language-Image Pretraining](https://neurips.cc/virtual/2026/poster/148888) | Poster | 3.0 |

### Self-supervised learning and world models (6)

| Paper | Type | Score |
|---|---|---|
| [Extracting Governing Equations from Latent Dynamics via Multi-View Contrastive Learning](https://neurips.cc/virtual/2026/poster/155982) | Poster | 4.0 |
| [A World Model of Radiologist Reading for Medical Image Representation Learning](https://neurips.cc/virtual/2026/poster/154476) | Poster | 3.0 |
| [Breaking feature collapse in self-supervised time series encoders](https://neurips.cc/virtual/2026/poster/155178) | Poster | 3.0 |
| [Contrast encodes inductive bias: separating slow noise from dynamics in predictive representation learning](https://neurips.cc/virtual/2026/poster/149353) | Poster | 3.0 |
| [Learning What's Real: Disentangling Signals and Measurement Artifacts in Multi-Sensor Data, with Applications to Astrophysics](https://neurips.cc/virtual/2026/poster/154825) | Poster | 3.0 |
| [MotorSense: A Video-EMG Dataset of Motoric Representations for Action Understanding](https://neurips.cc/virtual/2026/poster/154831) | Poster | 3.0 |

### Representation alignment (12)

| Paper | Type | Score |
|---|---|---|
| [Attention Alignment Between Humans and Vision-Language Models](https://neurips.cc/virtual/2026/poster/155371) | Poster | 4.0 |
| [Training Vision Models to Recognize Faces and Emotions Does Not Consistently Improve Neural Alignment](https://neurips.cc/virtual/2026/poster/150276) | Poster | 4.0 |
| [WASP: Weakly Aligned Spatiotemporal Pairs for Fetal Brain MRI–Ultrasound Learning](https://neurips.cc/virtual/2026/poster/151594) | Poster | 4.0 |
| [Geometry-Aware Similarity Metrics for Neural Representations on Riemannian and Statistical Manifolds](https://neurips.cc/virtual/2026/poster/150840) | Oral | 3.0 |
| [Aligning MLLMs with the Latent Structure of Human Cognition via Behavior-Derived Semantic Dimensions](https://neurips.cc/virtual/2026/poster/152778) | Poster | 3.0 |
| [Beyond DSA: Conjugacy-based Comparison of Dynamical Systems](https://neurips.cc/virtual/2026/poster/152248) | Poster | 3.0 |
| [Context-Aware Generative Imputation for Robust Multimodal Learning in Missing Modality Scenarios](https://neurips.cc/virtual/2026/poster/151257) | Poster | 3.0 |
| [Displacement Geometry Captures Platonic Shared Reality Across Models and Modalities](https://neurips.cc/virtual/2026/poster/152623) | Poster | 3.0 |
| [RankAlign: Vision-Language Representation Alignment via Rank Transformation](https://neurips.cc/virtual/2026/poster/149742) | Poster | 3.0 |
| [When Are Multimodal Predictions Biologically Supported? A Diagnostic Evaluation Framework](https://neurips.cc/virtual/2026/poster/139798) | Poster, E&D track | 3.0 |
| [When to Align, When to Predict: A Phase Diagram for Multimodal Learning](https://neurips.cc/virtual/2026/poster/149570) | Poster | 3.0 |
| [Words That Make Language Models Perceive](https://neurips.cc/virtual/2026/poster/155330) | Poster | 3.0 |

### Interpretability (6)

| Paper | Type | Score |
|---|---|---|
| [What do EEG Foundation Models Capture from Human Brain Signals?](https://neurips.cc/virtual/2026/poster/150770) | Spotlight | 5.0 |
| [Mechanistic Interpretability of EEG Foundation Models via Sparse Autoencoders](https://neurips.cc/virtual/2026/poster/150909) | Poster | 5.0 |
| [What Do SAE Features Encode? Evidence from Human Neural Activity](https://neurips.cc/virtual/2026/poster/151242) | Poster | 5.0 |
| [Concept-Localized Generative Representations](https://neurips.cc/virtual/2026/poster/150809) | Poster | 3.0 |
| [Localizing and Repairing Sparse-Prompt Failure in SAM Decoders via Box-to-Point Counterfactual](https://neurips.cc/virtual/2026/poster/148596) | Poster | 3.0 |
| [OperatorSHAP: Fast and Accurate Shapley Value Estimation for Neural Operators](https://neurips.cc/virtual/2026/poster/154322) | Poster | 3.0 |

### Time series and physiology (7)

| Paper | Type | Score |
|---|---|---|
| [ClinStab: Stability-Oriented Learning for Medical Time Series via Dual-Stream Alignment](https://neurips.cc/virtual/2026/poster/149545) | Poster | 4.0 |
| [Hypnos: Learning Generalisable Representations of Sleep Physiology via Next-Token Prediction](https://neurips.cc/virtual/2026/poster/149519) | Poster | 4.0 |
| [From Post-Hoc to Ante-Hoc: Consistently Explainable Semi-Supervised Time Series Classification](https://neurips.cc/virtual/2026/poster/154078) | Poster | 3.0 |
| [OTIS: Learning High-Quality Time Series Features With Tiny Encoders](https://neurips.cc/virtual/2026/poster/156785) | Poster, Journal track | 3.0 |
| [PPG2ECG: Physiology-Guided Latent Rectified Flow for Electro-Hemodynamic PPG-to-ECG Generation](https://neurips.cc/virtual/2026/poster/150392) | Poster | 3.0 |
| [Remote Photoplethysmography Based on a Skin Reflection Exponential Model](https://neurips.cc/virtual/2026/poster/149070) | Poster | 3.0 |
| [Revitalizing Medical Time Series with Vision-Informed Retrieval: A Vision-Language Perspective](https://neurips.cc/virtual/2026/poster/153559) | Poster | 3.0 |

### Uncertainty and inference (4)

| Paper | Type | Score |
|---|---|---|
| [High-dimensional Gaussian Graphical Model Testing for Long-Memory Time Series](https://neurips.cc/virtual/2026/poster/151184) | Poster | 4.0 |
| [QUTCC: Quantile Uncertainty Training and Conformal Calibration for Imaging Inverse Problems](https://neurips.cc/virtual/2026/poster/150551) | Poster | 4.0 |
| [RnR: a meta-solver for causal discovery in undersampled time series data](https://neurips.cc/virtual/2026/poster/150826) | Poster | 4.0 |
| [Mesh Invaiant Infinite Dimensional Adaptive  MCMC for Latent Gaussian Processes](https://neurips.cc/virtual/2026/poster/153392) | Poster | 3.0 |

### Vision and 3D (3)

| Paper | Type | Score |
|---|---|---|
| [BEAST3D: animal behavioral analysis and neural encoding from multi-view video via Gaussian splatting](https://neurips.cc/virtual/2026/poster/149762) | Oral | 3.0 |
| [Bounding Global and Local Compression Error of Signal Parameterizations](https://neurips.cc/virtual/2026/poster/148822) | Poster | 3.0 |
| [CD-RCM: Generalizable Continuous-Depth Novel View Synthesis for Reflectance Confocal Microscopy](https://neurips.cc/virtual/2026/poster/156085) | Poster | 3.0 |

### Other (2)

| Paper | Type | Score |
|---|---|---|
| [GEM: A Dual-Scale Architecture for Graph-Level Hierarchical Representation Learning](https://neurips.cc/virtual/2026/poster/149511) | Poster | 3.0 |
| [GenZ: Hybrid statistical–foundational models for knowledge discovery from real-valued multidimensional targets](https://neurips.cc/virtual/2026/poster/151515) | Poster | 3.0 |
