<h1 align="center">AIE-Bench: A Difficulty-Graded Benchmark for Agentic Image Editing</h1>

<p align="center">
  <b>Yuhui Wu<sup>1,2</sup>, Shuaizheng Liu<sup>1,2</sup>, Chenxi Xie<sup>1,2</sup>, Xiangtao Kong<sup>1,2</sup>, Qiaosi Yi<sup>1,2</sup>, Lei Zhang<sup>1,2</sup></b>
</p>

<p align="center">
  <sup>1</sup>The Hong Kong Polytechnic University &nbsp;&nbsp;·&nbsp;&nbsp; <sup>2</sup>OPPO Research Institute
</p>

<p align="center">
  <a href="#"><img src="https://img.shields.io/badge/Paper-coming%20soon-blue?logo=adobeacrobatreader&logoColor=white" alt="Paper"></a>
  <a href="#"><img src="https://img.shields.io/badge/Dataset-Hugging%20Face-yellow?logo=huggingface&logoColor=white" alt="Dataset"></a>
  <a href="https://polyu-vclab.github.io/AIE-Bench/#leaderboard"><img src="https://img.shields.io/badge/Leaderboard-Website-a02f42?logo=githubpages&logoColor=white" alt="Leaderboard"></a>
</p>

## 📑 Table of Contents

- [🧭 Overview](#overview)
- [🏆 Leaderboard](#leaderboard)
- [📦 Data](#data)
- [🗂️ Repository Structure](#repository-structure)
- [⚙️ Installation](#installation)
  - [🔑 API credentials](#api-credentials)
- [🔌 1. Tool server (controller + workers)](#tool-server)
  - [🎯 1.1 Grounded-SAM worker](#grounded-sam-worker)
  - [✏️ 1.2 Remote editing workers (FireRed / JoyAI)](#editing-workers)
- [🚀 2. Baseline inference](#baseline-inference)
- [🧠 3. AIE-Router](#aie-router)
- [📊 4. Evaluation](#evaluation)
  - [📈 Metrics](#metrics)
- [🙏 Acknowledgements](#acknowledgements)
- [📄 License](#license)
- [✍️ Citation](#citation)

<a id="overview"></a>

## 🧭 Overview

<p align="center">
  <img src="assets/teaser.png" alt="AIE-Bench teaser" width="100%">
</p>

<p align="center">
  <i>Overview of AIE-Bench and model performance on it. Samples are grouped by reasoning difficulty and execution difficulty; the bottom-right ranks all evaluated methods by their overall editing success rate (SR).</i>
</p>

Agentic image editing (AIE) systems have emerged as a strong alternative to
single-turn editing models, yet existing benchmarks only report scores over a
flat task taxonomy and do not probe the intrinsic behaviors of AIE systems.
**AIE-Bench** fills this gap with 1,000 editing samples across 31 edit types,
organized along two dimensions that are central to AIE: **reasoning
difficulty** (how direct the intent is and how much inference the instruction
requires) and **execution difficulty** (scene complexity, number of sub-tasks,
and extent of required modifications). The two dimensions yield four difficulty
groups: both-easy, reasoning-hard, execution-hard, and both-hard. Each sample
is specified by content-specific atomic rubrics that guide MLLM judgment,
giving robust evaluation on hard samples. We further present **AIE-Router**, a
routing-based AIE system that adaptively allocates effort across editing
tasks. Across 20 evaluated image editing methods, agentic methods deliver
conspicuous gains on reasoning-intensive cases while modest gains on
execution-hard ones, and AIE-Router shows strong editing capability with
better efficiency.

<a id="leaderboard"></a>

## 🏆 Leaderboard

<div style="overflow-x: auto;">

<table align="center">
  <thead>
    <tr>
      <th rowspan="2" align="center">Rank</th>
      <th rowspan="2" align="left">Method</th>
      <th colspan="2" align="center">Overall</th>
      <th colspan="2" align="center">Both-Easy</th>
      <th colspan="2" align="center">Reason-Hard</th>
      <th colspan="2" align="center">Exec-Hard</th>
      <th colspan="2" align="center">Both-Hard</th>
    </tr>
    <tr>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">🥇</td>
      <td align="left">GPT2.5‑AIE‑Router</td>
      <td align="right"><b>83.9</b></td>
      <td align="right">0.652</td>
      <td align="right"><b>89.8</b></td>
      <td align="right">0.617</td>
      <td align="right">82.3</td>
      <td align="right">0.669</td>
      <td align="right"><b>84.5</b></td>
      <td align="right">0.662</td>
      <td align="right"><b>76.5</b></td>
      <td align="right">0.670</td>
    </tr>
    <tr>
      <td align="center">🥈</td>
      <td align="left">NB2‑AIE‑Router</td>
      <td align="right">79.3</td>
      <td align="right">0.677</td>
      <td align="right">89.5</td>
      <td align="right">0.649</td>
      <td align="right">76.5</td>
      <td align="right">0.713</td>
      <td align="right">77.3</td>
      <td align="right">0.679</td>
      <td align="right">69.9</td>
      <td align="right">0.669</td>
    </tr>
    <tr>
      <td align="center">🥉</td>
      <td align="left">Nano Banana 3</td>
      <td align="right">77.9</td>
      <td align="right"><b>0.768</b></td>
      <td align="right">86.8</td>
      <td align="right"><b>0.784</b></td>
      <td align="right"><b>82.8</b></td>
      <td align="right">0.786</td>
      <td align="right">77.5</td>
      <td align="right">0.743</td>
      <td align="right">59.0</td>
      <td align="right"><b>0.754</b></td>
    </tr>
    <tr>
      <td align="center">4</td>
      <td align="left">GPT‑Image‑2.5</td>
      <td align="right">77.9</td>
      <td align="right">0.628</td>
      <td align="right">89.3</td>
      <td align="right">0.602</td>
      <td align="right">74.1</td>
      <td align="right">0.644</td>
      <td align="right">78.1</td>
      <td align="right">0.632</td>
      <td align="right">65.5</td>
      <td align="right">0.641</td>
    </tr>
    <tr>
      <td align="center">5</td>
      <td align="left">GPT‑Image‑2</td>
      <td align="right">77.1</td>
      <td align="right">0.633</td>
      <td align="right">89.4</td>
      <td align="right">0.618</td>
      <td align="right">75.3</td>
      <td align="right">0.648</td>
      <td align="right">77.4</td>
      <td align="right">0.639</td>
      <td align="right">60.3</td>
      <td align="right">0.630</td>
    </tr>
    <tr>
      <td align="center">6</td>
      <td align="left">Nano Banana 2.1</td>
      <td align="right">74.3</td>
      <td align="right">0.647</td>
      <td align="right">82.0</td>
      <td align="right">0.652</td>
      <td align="right">78.2</td>
      <td align="right">0.677</td>
      <td align="right">68.0</td>
      <td align="right">0.636</td>
      <td align="right">65.8</td>
      <td align="right">0.615</td>
    </tr>
    <tr>
      <td align="center">7</td>
      <td align="left">GPT‑Image‑1.5</td>
      <td align="right">73.7</td>
      <td align="right">0.590</td>
      <td align="right">85.3</td>
      <td align="right">0.541</td>
      <td align="right">72.9</td>
      <td align="right">0.606</td>
      <td align="right">71.9</td>
      <td align="right">0.604</td>
      <td align="right">59.5</td>
      <td align="right">0.628</td>
    </tr>
    <tr>
      <td align="center">8</td>
      <td align="left">Nano Banana 2</td>
      <td align="right">72.7</td>
      <td align="right">0.664</td>
      <td align="right">86.3</td>
      <td align="right">0.644</td>
      <td align="right">70.0</td>
      <td align="right">0.673</td>
      <td align="right">72.4</td>
      <td align="right">0.671</td>
      <td align="right">56.1</td>
      <td align="right">0.672</td>
    </tr>
    <tr>
      <td align="center">9</td>
      <td align="left">Nano Banana Pro</td>
      <td align="right">71.6</td>
      <td align="right">0.669</td>
      <td align="right">83.6</td>
      <td align="right">0.636</td>
      <td align="right">70.0</td>
      <td align="right">0.693</td>
      <td align="right">71.7</td>
      <td align="right">0.687</td>
      <td align="right">55.6</td>
      <td align="right">0.665</td>
    </tr>
    <tr>
      <td align="center">10</td>
      <td align="left">JoyAI‑AIE‑Router</td>
      <td align="right">64.5</td>
      <td align="right">0.658</td>
      <td align="right">79.5</td>
      <td align="right">0.621</td>
      <td align="right">61.1</td>
      <td align="right">0.694</td>
      <td align="right">60.0</td>
      <td align="right">0.659</td>
      <td align="right">52.1</td>
      <td align="right">0.666</td>
    </tr>
  </tbody>
</table>

</div>

<details>
<summary>Show the remaining 17 methods (ranks 11–27)</summary>

<div style="overflow-x: auto;">

<table align="center">
  <thead>
    <tr>
      <th rowspan="2" align="center">Rank</th>
      <th rowspan="2" align="left">Method</th>
      <th colspan="2" align="center">Overall</th>
      <th colspan="2" align="center">Both-Easy</th>
      <th colspan="2" align="center">Reason-Hard</th>
      <th colspan="2" align="center">Exec-Hard</th>
      <th colspan="2" align="center">Both-Hard</th>
    </tr>
    <tr>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
      <th align="right">SR</th>
      <th align="right">CP</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">11</td>
      <td align="left">FireRed‑AIE‑Router</td>
      <td align="right">64.4</td>
      <td align="right">0.751</td>
      <td align="right">78.9</td>
      <td align="right">0.719</td>
      <td align="right">63.6</td>
      <td align="right"><b>0.813</b></td>
      <td align="right">60.4</td>
      <td align="right"><b>0.766</b></td>
      <td align="right">48.5</td>
      <td align="right">0.704</td>
    </tr>
    <tr>
      <td align="center">12</td>
      <td align="left">Nano Banana</td>
      <td align="right">62.3</td>
      <td align="right">0.647</td>
      <td align="right">76.2</td>
      <td align="right">0.591</td>
      <td align="right">58.4</td>
      <td align="right">0.679</td>
      <td align="right">59.4</td>
      <td align="right">0.657</td>
      <td align="right">50.1</td>
      <td align="right">0.678</td>
    </tr>
    <tr>
      <td align="center">13</td>
      <td align="left">JoyAI‑Image‑Edit</td>
      <td align="right">60.4</td>
      <td align="right">0.650</td>
      <td align="right">77.4</td>
      <td align="right">0.616</td>
      <td align="right">55.3</td>
      <td align="right">0.687</td>
      <td align="right">57.1</td>
      <td align="right">0.657</td>
      <td align="right">45.2</td>
      <td align="right">0.645</td>
    </tr>
    <tr>
      <td align="center">14</td>
      <td align="left">FireRed‑Image‑Edit‑1.1</td>
      <td align="right">60.3</td>
      <td align="right">0.709</td>
      <td align="right">79.0</td>
      <td align="right">0.706</td>
      <td align="right">60.0</td>
      <td align="right">0.766</td>
      <td align="right">58.0</td>
      <td align="right">0.731</td>
      <td align="right">35.7</td>
      <td align="right">0.613</td>
    </tr>
    <tr>
      <td align="center">15</td>
      <td align="left">FLUX.2 [klein] 9B</td>
      <td align="right">58.9</td>
      <td align="right">0.748</td>
      <td align="right">79.3</td>
      <td align="right">0.740</td>
      <td align="right">55.3</td>
      <td align="right">0.791</td>
      <td align="right">49.4</td>
      <td align="right">0.749</td>
      <td align="right">44.7</td>
      <td align="right">0.707</td>
    </tr>
    <tr>
      <td align="center">16</td>
      <td align="left">FLUX.2 [dev]</td>
      <td align="right">55.4</td>
      <td align="right">0.698</td>
      <td align="right">72.7</td>
      <td align="right">0.729</td>
      <td align="right">51.7</td>
      <td align="right">0.765</td>
      <td align="right">51.4</td>
      <td align="right">0.657</td>
      <td align="right">38.9</td>
      <td align="right">0.619</td>
    </tr>
    <tr>
      <td align="center">17</td>
      <td align="left">LongCat‑Image‑Edit</td>
      <td align="right">54.5</td>
      <td align="right">0.612</td>
      <td align="right">72.7</td>
      <td align="right">0.589</td>
      <td align="right">54.3</td>
      <td align="right">0.666</td>
      <td align="right">51.3</td>
      <td align="right">0.594</td>
      <td align="right">31.6</td>
      <td align="right">0.601</td>
    </tr>
    <tr>
      <td align="center">18</td>
      <td align="left">FLUX.2 [klein] 4B</td>
      <td align="right">52.6</td>
      <td align="right">0.747</td>
      <td align="right">73.6</td>
      <td align="right">0.730</td>
      <td align="right">46.2</td>
      <td align="right">0.780</td>
      <td align="right">43.4</td>
      <td align="right">0.765</td>
      <td align="right">40.6</td>
      <td align="right">0.711</td>
    </tr>
    <tr>
      <td align="center">19</td>
      <td align="left">EditThinker‑AIE‑Router</td>
      <td align="right">48.8</td>
      <td align="right">0.663</td>
      <td align="right">72.6</td>
      <td align="right">0.611</td>
      <td align="right">49.1</td>
      <td align="right">0.716</td>
      <td align="right">31.9</td>
      <td align="right">0.693</td>
      <td align="right">33.6</td>
      <td align="right">0.636</td>
    </tr>
    <tr>
      <td align="center">20</td>
      <td align="left">EditThinker</td>
      <td align="right">46.9</td>
      <td align="right">0.653</td>
      <td align="right">71.9</td>
      <td align="right">0.602</td>
      <td align="right">46.6</td>
      <td align="right">0.701</td>
      <td align="right">29.3</td>
      <td align="right">0.671</td>
      <td align="right">31.8</td>
      <td align="right">0.649</td>
    </tr>
    <tr>
      <td align="center">21</td>
      <td align="left">Qwen‑Image‑Edit‑2511</td>
      <td align="right">43.3</td>
      <td align="right">0.665</td>
      <td align="right">69.5</td>
      <td align="right">0.612</td>
      <td align="right">40.7</td>
      <td align="right">0.709</td>
      <td align="right">25.8</td>
      <td align="right">0.692</td>
      <td align="right">29.2</td>
      <td align="right">0.656</td>
    </tr>
    <tr>
      <td align="center">22</td>
      <td align="left">Step1X‑Edit‑v1.2</td>
      <td align="right">41.4</td>
      <td align="right">0.667</td>
      <td align="right">70.3</td>
      <td align="right">0.645</td>
      <td align="right">36.0</td>
      <td align="right">0.727</td>
      <td align="right">31.3</td>
      <td align="right">0.651</td>
      <td align="right">17.2</td>
      <td align="right">0.647</td>
    </tr>
    <tr>
      <td align="center">23</td>
      <td align="left">IntentEdit‑AIE‑Router</td>
      <td align="right">38.1</td>
      <td align="right">0.694</td>
      <td align="right">66.2</td>
      <td align="right">0.690</td>
      <td align="right">34.3</td>
      <td align="right">0.759</td>
      <td align="right">28.9</td>
      <td align="right">0.664</td>
      <td align="right">12.4</td>
      <td align="right">0.654</td>
    </tr>
    <tr>
      <td align="center">24</td>
      <td align="left">FLUX.1 Kontext [dev]</td>
      <td align="right">36.7</td>
      <td align="right">0.696</td>
      <td align="right">65.5</td>
      <td align="right">0.696</td>
      <td align="right">29.6</td>
      <td align="right">0.755</td>
      <td align="right">28.3</td>
      <td align="right">0.673</td>
      <td align="right">13.1</td>
      <td align="right">0.650</td>
    </tr>
    <tr>
      <td align="center">25</td>
      <td align="left">IntentEdit</td>
      <td align="right">36.1</td>
      <td align="right">0.656</td>
      <td align="right">65.3</td>
      <td align="right">0.654</td>
      <td align="right">32.2</td>
      <td align="right">0.728</td>
      <td align="right">25.3</td>
      <td align="right">0.658</td>
      <td align="right">10.7</td>
      <td align="right">0.566</td>
    </tr>
    <tr>
      <td align="center">26</td>
      <td align="left">OmniGen2</td>
      <td align="right">30.6</td>
      <td align="right">0.676</td>
      <td align="right">57.2</td>
      <td align="right">0.676</td>
      <td align="right">27.2</td>
      <td align="right">0.711</td>
      <td align="right">22.0</td>
      <td align="right">0.716</td>
      <td align="right">5.5</td>
      <td align="right">0.581</td>
    </tr>
    <tr>
      <td align="center">27</td>
      <td align="left">BAGEL</td>
      <td align="right">30.2</td>
      <td align="right">0.716</td>
      <td align="right">56.3</td>
      <td align="right">0.752</td>
      <td align="right">24.3</td>
      <td align="right">0.759</td>
      <td align="right">19.9</td>
      <td align="right">0.749</td>
      <td align="right">11.1</td>
      <td align="right">0.568</td>
    </tr>
  </tbody>
</table>

</div>

</details>

<a id="data"></a>

## 📦 Data

All benchmark data (the benchmark JSON with difficulty annotations, source
images, and reference images) is hosted on Hugging Face:

- **AIE-Bench dataset**: <!-- TODO: Hugging Face link -->

Example layout after downloading (using `OpenThinkIMG/` as the dataset root):

```
OpenThinkIMG/
├── merged_benchmarks_1k_final_upload.json     # benchmark JSON (1000 samples)
└── agentbench/
    └── source_upload/                         # source images, mirroring save_name
        ├── both_easy/
        │   └── geditv2/
        │       └── background_change/
        │           ├── 1.png
        │           └── ...
        ├── both_hard/
        ├── exec_hard/
        └── reason_hard/
```

Each entry in the benchmark JSON looks like:

```json
[
  {
    "metadata": {
      "image_path": "...",
      "instruction": "...",
      "edit_type": "...",
      "edit_level": "Q1",
      "reference": [],
      "save_name": "both_easy/geditv2/background_change/1.png"
    }
  }
]
```

The scripts default to `data/benchmark.json`; point them to the downloaded
JSON via `--json-path` / the `BENCH_JSON` environment variable, and pass the
image root via `--data-root`.

<a id="repository-structure"></a>

## 🗂️ Repository Structure

```
AIE-Bench/
├── assets/                             # teaser image for README
├── inference_scripts/                  # baseline inference
│   ├── infer_baselines.sh              #   unified inference launcher
│   └── infer_*.py                      #   per-model inference scripts
├── evaluation/                         # evaluation + metric aggregation
│   ├── eval_baselines_gpt.py           #   main evaluator (used for all reported scores)
│   ├── eval_baselines.sh
│   ├── stat_eval_by_level.py           #   aggregate IF/IQ/CP by difficulty level
│   ├── stat_success_rate.py            #   success rate by difficulty level
│   └── stat_combined.py                #   merge into Markdown/LaTeX tables
├── router/                             # AIE-Router agent pipeline
│   ├── aierouter.py                    # routed pipeline, API editing backends
│   ├── aierouter_controller.py         # routed pipeline, local editing workers
│   ├── test_search_api_class.py        # Google image search (SerpApi)
│   ├── utils.py                        # shared helpers: extract_json, pil_to_base64,
│   │                                   #   call_real_grounded_sam_tool, call_real_editing_tool
│   ├── aierouter.sh
│   └── aierouter_controller.sh
├── tool_server/                        # tool server: controller + workers (adapted from OpenThinkIMG)
│   ├── scripts/
│   │   ├── start_controller.sh
│   │   ├── start_grounded_sam.sh
│   │   ├── start_firered_worker.sh     #   remote editing worker (FireRed-Image-Edit)
│   │   ├── start_joyai_worker.sh       #   remote editing worker (JoyAI-Image-Edit)
│   │   └── build_groundingdino.sh      #   one-time CUDA-op build
│   └── tool_workers/online_workers/
│       ├── controller.py               #   worker registry / dispatcher
│       ├── grounded_sam_worker.py      #   GroundingDINO + SAM 2 worker
│       ├── fireredimageedit_worker.py  #   FireRed-Image-Edit worker
│       ├── joyaiimageedit_worker.py    #   JoyAI-Image-Edit worker
│       ├── base_tool_worker.py         #   FastAPI worker base class
│       ├── setup.py                    #   upstream GroundingDINO build script
│       └── groundingdino/              #   GroundingDINO source snapshot (Apache-2.0)
├── requirements.txt
└── README.md
```

<a id="installation"></a>

## ⚙️ Installation

```bash
conda create -n aiebench python=3.10 -y
# -n aiebench: environment name; python=3.10: Python version; -y: confirm without prompting
conda activate aiebench
# aiebench: name of the environment to activate
pip install -r requirements.txt
# -r requirements.txt: install the packages listed in requirements.txt
```

Notes:

- **SAM 2** (used by the Grounded-SAM worker) is installed from source:
  `pip install git+https://github.com/facebookresearch/sam2.git`, and its
  checkpoint `sam2.1_hiera_large.pt` downloaded per the official instructions.
- **GroundingDINO**: a source snapshot of the official
  [GroundingDINO](https://github.com/IDEA-Research/GroundingDINO) package
  (Apache-2.0, upstream `setup.py`/`LICENSE` included) ships under
  `tool_server/tool_workers/online_workers/groundingdino/` together with its
  CUDA sources — the compiled extension is not redistributed. Build it once in
  place and download `groundingdino_swint_ogc.pth`:

  ```bash
  bash tool_server/scripts/build_groundingdino.sh
  ```

- The open-weight editing baselines (FireRed, Qwen-Image-Edit, LongCat, JoyAI,
  Step1X, FLUX) each need their own checkpoints and may need different
  `diffusers` versions; see `inference_scripts/infer_baselines.sh`.

<a id="api-credentials"></a>

### 🔑 API credentials

All LLM/VLM calls go through OpenAI-compatible endpoints. No keys are shipped
in this repository — set them via environment variables:

| Variable | Used by | Purpose |
| --- | --- | --- |
| `OPENAI_API_KEY` | everything | API key for GPT/Gemini-compatible endpoints |
| `OPENAI_API_ENDPOINT` | evaluation | base URL override (default `https://api.openai.com/v1`) |
| `SERPAPI_API_KEY` | router | Google image search for reference retrieval |

<a id="tool-server"></a>

## 🔌 1. Tool server (controller + workers)

The tool server hosts the model workers that AIE-Router and the evaluator call
through a single controller:

- **Grounded-SAM worker** (`grounded_sam_worker.py`): GroundingDINO box
  detection + SAM 2 segmentation. AIE-Router calls it to produce target masks
  when the planner enables segmentation, and the evaluator calls it to build
  masks for content-preservation PSNR/SSIM.
- **Editing workers** (`fireredimageedit_worker.py`,
  `joyaiimageedit_worker.py`): expose locally deployed open-weight
  image-editing models (FireRed-Image-Edit, JoyAI-Image-Edit) through the
  controller's worker API, so AIE-Router can use them as editing backends in
  controller mode.
- **Controller** (`controller.py`): worker registry and dispatcher; clients
  resolve workers via `/get_worker_address` and send jobs via
  `/worker_generate`.

> The controller / worker tool-server infrastructure is adapted from the
> [OpenThinkIMG](https://github.com/zhaochen0110/OpenThinkIMG) project.

<a id="grounded-sam-worker"></a>

### 🎯 1.1 Grounded-SAM worker

Both the router and the evaluator call a `grounded_sam` worker (GroundingDINO
box detection + SAM 2 segmentation) through a lightweight controller.

```bash
# one-time: build the GroundingDINO CUDA op in place
bash tool_server/scripts/build_groundingdino.sh

# terminal 1: controller (default port 20001)
bash tool_server/scripts/start_controller.sh

# terminal 2: Grounded-SAM worker, registers itself on the controller
GROUNDING_DINO_CKPT=/path/to/groundingdino_swint_ogc.pth \
SAM2_CKPT=/path/to/sam2.1_hiera_large.pt \
bash tool_server/scripts/start_grounded_sam.sh http://localhost:20001 0
# http://localhost:20001: tool-server controller URL the worker registers with
# 0: GPU id (CUDA_VISIBLE_DEVICES) on the worker host
```

The worker answers `POST /worker_generate` with RLE-encoded masks; clients
resolve the worker address through the controller's `/get_worker_address`.

<a id="editing-workers"></a>

### ✏️ 1.2 Remote editing workers (FireRed / JoyAI)

The controller-backend router mode (`router/aierouter_controller.sh`) can use
a locally deployed image-editing model as its editor. Two editing workers ship
with the repo: **FireRed-Image-Edit** (`fireredimageedit_worker.py`) and
**JoyAI-Image-Edit** (`joyaiimageedit_worker.py`).

They can be launched on any GPU host (including a remote machine) as long as
that host can reach the controller URL and the controller can reach the worker
port. On startup the worker registers its own `host:port` with the controller.

```bash
# on the GPU host — pass the controller address and the GPU id
bash tool_server/scripts/start_firered_worker.sh http://<controller-host>:20001 0
# http://<controller-host>:20001: tool-server controller URL the worker registers with
# 0: GPU id (CUDA_VISIBLE_DEVICES) on the worker host

bash tool_server/scripts/start_joyai_worker.sh http://<controller-host>:20001 0
# http://<controller-host>:20001: tool-server controller URL the worker registers with
# 0: GPU id (CUDA_VISIBLE_DEVICES) on the worker host
```

Environment overrides:

| Worker | Checkpoint (`MODEL_PATH`) | Registered `MODEL_NAME` | `WORKER_PORT` |
| --- | --- | --- | --- |
| FireRed | `/path/to/ckpt/FireRed-Image-Edit-1.1` | `firerededit` | `20010` |
| JoyAI | `/path/to/ckpt/JoyAI-Image-Edit-Diffusers` | `joyaiedit` | `20011` |

Use the registered model name as `backend_model` in the router:

```bash
bash router/aierouter_controller.sh 1 0 firerededit
# 1: num_chunks (number of chunks to split the benchmark into)
# 0: chunk_idx (0-based index of the chunk to run)
# firerededit: backend_model, the editing worker name registered on the controller
```

<a id="baseline-inference"></a>

## 🚀 2. Baseline inference

Generate edited images for every benchmark sample:

```bash
export OPENAI_API_KEY=sk-...
BENCH_JSON=data/benchmark.json bash inference_scripts/infer_baselines.sh gptimage25
# gptimage25: baseline name selecting the editing model (see inference_scripts/infer_baselines.sh)
# BENCH_JSON: path to the benchmark JSON (optional, default data/benchmark.json)
BENCH_JSON=data/benchmark.json CKPT_ROOT=/path/to/ckpt bash inference_scripts/infer_baselines.sh firered
# firered: baseline name selecting the editing model (see inference_scripts/infer_baselines.sh)
# BENCH_JSON: path to the benchmark JSON (optional, default data/benchmark.json)
# CKPT_ROOT: directory containing the open-weight model checkpoints
```

Results are written under `inference_scripts/results/<baseline_name>/`, mirroring the
benchmark's `save_name` layout (one image per sample); the leading directory
of `save_name` groups samples into the difficulty buckets `both_easy`,
`both_hard`, `exec_hard`, and `reason_hard`:

```
inference_scripts/results/gptimage25/            # example: gptimage25 baseline output
├── result.json                           # list, one entry per edited sample
├── both_easy/
│   └── geditv2/
│       └── background_change/
│           ├── 1.png                     # edited output for sample 1
│           └── ...
├── both_hard/
├── exec_hard/
└── reason_hard/
```

Internal structure of `result.json` (top-level list; one object per sample):

```
[
  {
    "metadata": { ... },        # benchmark metadata (image_path, instruction, edit_type,
                                #   edit_level, reference, save_name)
    "result_path": "..."        # path to the saved edited image (added by the inference script)
  },
  ...
]
```

<a id="aie-router"></a>

## 🧠 3. AIE-Router

With API editing backends (GPT-Image / Gemini):

```bash
export OPENAI_API_KEY=sk-...
bash router/aierouter.sh 1 0 gpt-image-2.5-flare
# 1: num_chunks (number of chunks to split the benchmark into)
# 0: chunk_idx (0-based index of the chunk to run)
# gpt-image-2.5-flare: backend_model (image-editing API model)
```

With local editing workers registered on the controller (ablation):

```bash
# start an editing worker (e.g. qwenimageedit / firerededit / joyaiedit) on the controller first
bash router/aierouter_controller.sh 1 0 firerededit
# 1: num_chunks (number of chunks to split the benchmark into)
# 0: chunk_idx (0-based index of the chunk to run)
# firerededit: backend_model, the editing worker name registered on the controller
```

Output is written under `inference_scripts/results/<baseline_name>/` (baseline name
uses the `aierouter_<backend>` format, e.g. `aierouter_gptimage25`):

```
inference_scripts/results/aierouter_gptimage25/   # example: routed agent output
├── result_chunk_0.json                    # per-chunk sample summary
├── result_chunk_1.json
├── result_chunk_2.json
├── result_chunk_3.json
├── both_easy/
│   └── geditv2/
│       └── background_change/
│           ├── 1/                         # one directory per sample
│           │   ├── source.png             # source image copy
│           │   ├── attempt_0.png          # edited candidate from attempt 0
│           │   ├── attempt_1.png          # further candidates (best-of-N), if any
│           │   ├── final_edit.png         # chosen final edited image
│           │   ├── mask_<caption>_<ts>.png # optional segmentation masks used by the edit
│           │   ├── mask_merged_<ts>.png   # optional merged mask
│           │   └── trace.json             # per-sample agent trace
│           └── ...
├── both_hard/
├── exec_hard/
└── reason_hard/
```

Internal structure of `result_chunk_<i>.json` (list; one object per sample):

```
[
  {
    "source_info": { ... },     # benchmark-provided source fields (when present)
    "source_bench": "...",      # source benchmark name (when present)
    "metadata": { ... },        # benchmark metadata (instruction, edit_type, edit_level, save_name, ...)
    "result_dir": "...",        # directory containing this sample's outputs and trace.json
    "final_status": "..."       # final pipeline outcome for the sample
  },
  ...
]
```

Internal structure of `trace.json`:

```
{
  "instruction": "...",         # edit instruction
  "source_img_path": "...",     # path to the source image
  "ref_img_paths": null,        # optional list of reference image paths
  "triage": {
    "json": { "difficulty": "...", "need_segmentation": bool,
              "need_retrieval": bool, "reason": "..." },
    "raw": "...",               # raw LLM response
    "difficulty": "..."         # parsed difficulty tag (EASY / MEDIUM / HARD)
  },
  "plan": {
    "json": { ... },            # conditional plan (segmentation / retrieval targets)
    "raw": "..."                # raw LLM response
  },
  "tool_usage": {
    "segmentation": bool, "retrieval": bool,
    "num_masks": int, "num_search_refs": int
  },
  "attempts": [
    {
      "attempt": int,
      "prompt": "...",          # prompt used for this attempt
      "semantic": float,        # evaluator semantic score
      "quality": float,         # evaluator quality score
      "combined": float,        # 0.7 * semantic + 0.3 * quality
      "verdict": "...",         # pass / refine verdict
      "feedback": "..."         # evaluator feedback for refinement
    }
  ],
  "chosen_attempt": int,        # index of the best-of-N attempt kept
  "final_status": "...",
  "timing": {
    "total_agent_time": float,
    "total_execution_time": float,
    "breakdown": [ ... ]        # per-stage timing records
  }
}
```

<a id="evaluation"></a>

## 📊 4. Evaluation

`evaluation/eval_baselines_gpt.py` implements the evaluation protocol used for
all reported scores: an upstream analyst produces a structured spec
(edit type, target elements, weighted atomic requirements, preservation spec);
an IF evaluator scores each atomic requirement at 0 / 0.5 / 1.0; an IQ
evaluator scores target / background / fusion quality; content preservation is
computed with masked PSNR/SSIM (grounded_sam masks when the controller is
available).

```bash
export OPENAI_API_KEY=sk-...
bash evaluation/eval_baselines.sh gptimage25 nanobanana2 firered
# gptimage25 nanobanana2 firered: model directory names under
#   inference_scripts/results (RESULTS_DIR) to evaluate; results are written under OUT_DIR
```

This writes one directory per sample under
`<OUT_DIR>/<model>/<level_prefix>/<bench>/<task>/<idx>/` (`OUT_DIR` defaults to
`inference_scripts/results_score`; `level_prefix` follows the editing-result layout,
i.e. `both_easy`, `both_hard`, `exec_hard`, or `reason_hard`):

```
inference_scripts/results_score/gptimage25/     # example: gptimage25 scores
├── _summary_chunk_0.json                # per-chunk aggregate summary
├── both_easy/
│   └── geditv2/
│       └── background_change/
│           ├── 1/                       # one directory per sample
│           │   ├── eval_report.json     # full per-sample evaluation report
│           │   ├── eval_sam_<ts>_<rand>.png # masks used for content-preservation scoring
│           │   └── stitched_visualization.png # source/edited/mask visualization (debug)
│           └── ...
├── both_hard/
├── exec_hard/
└── reason_hard/
```

Internal structure of `eval_report.json`:

```
{
  "sample_id": "...",
  "original_benchmark_info": {
    "source_info": { ... },        # benchmark-provided source fields
    "source_bench": "...",         # source benchmark name
    "metadata": { ... },           # benchmark metadata (instruction, edit_type, edit_level, save_name, ...)
    "final_image_path": "...",     # path to the evaluated edited image
    "save_name_no_ext": "..."
  },
  "edit_type": "...",
  "preproc": {
    "edit_type": "...",
    "target_elements": [ { "label": "...", "location": [ ... ], "features": "..." } ],
    "atomic_requirements": [
      { "req_id": "...", "text": "...", "type": "...", "weight": float }
    ],
    "preservation_spec": {
      "applicable": bool,
      "segment_targets": [ ... ],
      "mode": "..."
    }
  },
  "dimensions": {
    "instruction_following": {
      "dimension": "...", "score": float,
      "sub_scores": { "r1": float, ... },   # per-requirement scores (0 / 0.5 / 1.0)
      "evidence": [ ... ], "raw": { ... }
    },
    "image_quality": {
      "dimension": "...", "score": float,
      "sub_scores": { "target_quality": float,
                      "background_quality": float,
                      "fusion_quality": float },
      "evidence": [ ... ], "raw": { ... }
    },
    "content_preservation": {
      "dimension": "...", "score": float,
      "sub_scores": { "psnr_norm": float, "ssim": float },
      "evidence": [ ... ], "raw": { "psnr": float, "ssim": float }
    }
  },
  "overall": {
    "score": float,
    "weights_used": { "instruction_following": 0.4,
                      "image_quality": 0.3,
                      "content_preservation": 0.3 },
    "note": "..."
  }
}
```

Internal structure of `_summary_chunk_<i>.json`:

```
{
  "n": int,                       # number of samples aggregated
  "instruction_following": float,
  "image_quality": float,
  "content_preservation": float,
  "overall": float
}
```

<a id="metrics"></a>

### 📈 Metrics

```bash
# aggregate IF / IQ / CP / timing by difficulty level (Q1–Q4)
python evaluation/stat_eval_by_level.py --base inference_scripts/results_score
# --base: root directory containing per-model evaluation results (default inference_scripts/results_score)

# success rates + composite SR
python evaluation/stat_success_rate.py --base inference_scripts/results_score
# --base: root directory containing per-model evaluation results (default inference_scripts/results_score)

# merge both into Markdown tables + the LaTeX main table
python evaluation/stat_combined.py
```

These read the `eval_report.json` files under `--base` and write
`inference_scripts/eval_by_level.json`, `inference_scripts/success_rate_by_level.json`,
`inference_scripts/combined_tables.md`, and `inference_scripts/main_table.tex`.

<a id="acknowledgements"></a>

## 🙏 Acknowledgements

- The tool-server (controller / worker) infrastructure follows
  [OpenThinkIMG](https://github.com/zhaochen0110/OpenThinkIMG) /
  LLaVA-Plus-style serving.
- Segmentation uses
  [GroundingDINO](https://github.com/IDEA-Research/GroundingDINO) and
  [SAM 2](https://github.com/facebookresearch/sam2).
- Source benchmarks: ImgEdit, GEdit-Bench, REDEdit-Bench, UniREditBench,
  KRIS-Bench, RISEBench.

<a id="citation"></a>

## ✍️ Citation

```bibtex
<!-- TODO: add citation -->
```
