export const publications = [
  {
    id: "lightkv-2026",
    title: "Make Your LVLM KV Cache More Lightweight",
    venue: "TMLR",
    status: "accepted",
    year: 2026,
    authors: "<u>Xihao Chen</u>, Yangyang Guo, and Roger Zimmermann",
    meta: "Transactions on Machine Learning Research, May 2026",
    abstract:
      "Key-Value (KV) cache has become a de facto component of modern Large Vision-Language Models (LVLMs) for inference. While it enhances decoding efficiency in Large Language Models (LLMs), its direct adoption in LVLMs introduces substantial GPU memory overhead due to the large number of vision tokens processed during the prefill stage. To tackle this problem, we propose LightKV, a novel approach that reduces KV cache size by exploiting the redundancy among vision-token embeddings. Guided by text prompts, LightKV employs cross-modality message passing to aggregate informative messages across vision tokens and progressively compress them during prefill. This prompt-aware guidance distinguishes our method from prior vision-only compression strategies. We evaluate LightKV on eight open-source LVLMs across eight public benchmark datasets, e.g., MME and SeedBench. Experimental results demonstrate that with only 55% of the original vision tokens, LightKV (a) halves the vision-token KV cache size, (b) reduces computation by up to 40%, and (c) preserves general-purpose performance while significantly outperforming existing baselines.",
    pdf: "https://openreview.net/pdf?id=n77IeySrQl",
    code: "https://github.com/howtoosee/lightkv",
    bibtex: `@article{chen2026lightkv,
  title={Make Your LVLM KV Cache More Lightweight},
  author={Chen, Xihao and Guo, Yangyang and Zimmermann, Roger},
  journal={Transactions on Machine Learning Research},
  year={2026},
  url={https://openreview.net/forum?id=n77IeySrQl}
}`
  },
  {
    id: "seeing-the-unseen-2026",
    title: "Seeing the Unseen: Unified Visible-Invisible Motion for Physically Consistent Video Generation",
    venue: "NeurIPS",
    status: "accepted",
    year: 2026,
    authors: "Mingyang Bao, Fangda Ye, <u>Xihao Chen</u>, Bobo Li, Xiangtai Li, Shengqiong Wu",
    meta: "Neural Information Processing Systems, 2026",
    abstract:
      "Recent advances in video generation have achieved impressive visual quality, yet they often fail to produce physically consistent dynamics due to the lack of explicit modeling of underlying physical processes. Existing approaches either rely on simulators with strong assumptions or use coarse semantic guidance, and further struggle to effectively inject physical priors into generation models. In this work, we propose Seeing the Unseen, a unified framework for physics-grounded video generation. Our approach decomposes the problem into two stages: learning physical dynamics and injecting them into video synthesis. First, we introduce a lightweight Particle-based Graph Dynamics Simulator (PGDS) that learns generalizable physical interactions from data and predicts plausible 3D motion trajectories. Second, we propose a Visible-Invisible Motion Field (VIMF) that captures both motion observable in the input frame and motion that emerges over time due to object dynamics. This representation enables more complete and structured motion guidance compared to conventional physical signals. By integrating these trajectories into a diffusion-based generator, our method produces videos that are both visually coherent and physically consistent. Extensive experiments demonstrate improved motion accuracy, interaction consistency, and reduced physical artifacts compared to strong baselines.",
    pdf: "",
    code: "",
    bibtex: `@inproceedings{bao2026seeing,
  title={Seeing the Unseen: Unified Visible-Invisible Motion for Physically Consistent Video Generation},
  author={Bao, Mingyang and Ye, Fangda and Chen, Xihao and Li, Bobo and Li, Xiangtai and Wu, Shengqiong},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026}
}`
  },
  {
    id: "fliptrace-mcd-review",
    title: "Efficient Multimodal Contrastive Decoding via Budgeted Activation",
    venue: "Review",
    status: "review",
    year: 2026,
    authors: "<u>Xihao Chen</u>, Yangyang Guo, and Roger Zimmermann",
    meta: "Under review",
    abstract:
      "Multimodal contrastive decoding (MCD) has been widely adopted to mitigate hallucination in multimodal large language models (MLLMs). It is performed by contrasting predictions from an original input with those from an auxiliary branch. The inference latency thus increases to at least 2× that of vanilla decoding. However, our preliminary experiments show that MCD sparsely alters the output token (e.g., ~6% on POPE). This mismatch between computational cost and rate of altered tokens motivates our token-level analysis of MCD's activation. Accordingly, we introduce FlipTrace, a theoretical framework that characterizes MCD's effect as flips. We then prove a flip-immunity condition that bounds how many tokens MCD can affect and show that these effects concentrate where the bound predicts. Together, these findings lead to flip susceptibility, a statistic computed from the original logits alone that predicts token flips. Using this measure, we develop a training-free budgeted activation method, which prioritizes MCD activation on decoding steps with high flip susceptibility to track a user-specified budget. We evaluate our method across diverse combinations of seven MCD methods, four backbones, and five benchmarks, spanning visual and audio-visual tasks. Under the evaluation setting of each original MCD method, budgeted activation reduces the inference latency of MCD by up to 85%. Importantly, across all tested budgets, our method retains, sometimes even exceeds the performance of the underlying MCD methods.",
    pdf: "",
    code: "",
    bibtex: `@misc{chen2026fliptrace,
  title={Efficient Multimodal Contrastive Decoding via Budgeted Activation},
  author={Chen, Xihao and Guo, Yangyang and Zimmermann, Roger},
  note={Under review},
  year={2026}
}`
  },
  {
    id: "lvlm-coreset-review",
    title: "Efficient Coreset Selection for Accelerated Vision Instruction-Tuning",
    venue: "Review",
    status: "review",
    year: 2026,
    authors: "<u>Xihao Chen</u>, Yangyang Guo, and Roger Zimmermann",
    meta: "Under review",
    abstract:
      "Large Vision-Language Models (LVLMs) have demonstrated remarkable performance across a range of cross-modal understanding tasks. However, their supervised fine-tuning (SFT) stage often requires extensive data, leading to substantial challenges given limited resource budgets. In this work, we focus specifically on visual instruction SFT, where models are trained on multimodal instruction–response pairs rather than task-specific adaptation datasets. To address this bottleneck, recent efforts in data efficiency have exclusively relied on coreset selection to produce a reduced dataset of informative samples. All these methods, as found in this work, incur significant resource burdens in both time and additional storage required for coreset selection. Therefore, we propose a novel, resource-light coreset selection method for alleviating this bottleneck. Our method adopts a two-stage design: First, an LLM estimates the linguistic difficulty of each sample without visual input to identify high-language-prior samples. Second, we introduce a biased sampling distribution that favors challenging samples while maintaining data diversity. We evaluate our method on three representative models: LLaVA-1.5-7B, Qwen2-VL-7B, and InternVL2-8B, trained on two general-purpose datasets for visual instruction SFT. Our method consistently outperforms existing state-of-the-art baselines at the same coreset size budgets. More importantly, our approach delivers significant benefits in coreset selection efficiency than these baselines. These results together demonstrate the effectiveness and lightweight nature of our approach for efficient LVLM SFT, especially in resource-limited settings.",
    pdf: "",
    code: "",
    bibtex: `@misc{chen2026coreset,
  title={Efficient Coreset Selection for Accelerated Vision Instruction-Tuning},
  author={Chen, Xihao and Guo, Yangyang and Zimmermann, Roger},
  note={Under review},
  year={2026}
}`
  }

  /*
  ,
  {
    id: "synmemo-2026",
    title: "SynMemo: A Latent-First Framework and Benchmark for Multimodal Conversational Memory",
    venue: "Review",
    status: "review",
    year: 2026,
    authors: "<u>Xihao Chen</u>, Jizhizi Li, Amy Shi-Nash, Roger Zimmermann",
    meta: "Under review NeurIPS, 2026",
    abstract:
      "Memory is central to intelligent agents that operate over long horizons. Existing benchmark frameworks have enabled progress in evaluating such systems, but they still face two key limitations. First, supervision is often tied directly to observed dialogue traces rather than to explicitly modelled latent world states. As a result, the link between latent events, observations, and target memories is often implicit, making it difficult to generate dialogue and multimodal evidence in a controlled manner while preserving clear memory supervision. Second, existing resources remain predominantly text-based despite the inherently multimodal nature of real-world memory, largely because constructing multimodal datasets at scale requires realistic data to be collected, aligned, annotated, and released under significant privacy constraints. Although synthetic generation provides a scalable alternative, prior approaches are often only weakly grounded in explicit latent state, making it difficult to tightly align multimodal evidence, dialogue trajectories, and memory supervision. To address these issues, we propose SynMemo, a multi-agent framework that models world state and persona as persistent latent context, uses dynamic events to trigger memory-relevant updates, and generates aligned dialogues, multimodal artefacts, and supervision signals from the same latent foundation. This preserves explicit ground truth even when observations are partial, noisy, or temporally distributed. We further derive a supervision layer from this latent foundation to improve consistency and data fidelity, enabling scalable generation of high-quality multimodal memory data. Building on this framework, we introduce SynMemoBench, a benchmark dataset with human-checked annotations and tasks for question answering, session summarisation, and memory retrieval, along with baseline evaluations of existing memory systems. Together, SynMemo and SynMemoBench provide a reusable framework for training and evaluating multimodal memory systems.",
    pdf: "",
    code: "",
    bibtex: ""
  }
  */
];
