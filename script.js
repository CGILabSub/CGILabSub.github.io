const themes = [
  {
    id: "onboarding",
    accent: "#cfeee7",
    title: "연구팀 온보딩과 분석 환경",
    summary:
      "신입이 첫 주에 알아야 할 연구실의 데이터 흐름, 분석 서버, 폴더 규칙, 협업 방식, 질문 루프를 정리합니다.",
    tags: ["Start", "Lab rules", "Reproducibility"],
    sections: [
      {
        title: "첫 주 목표",
        body:
          "연구실의 연구 질문이 샘플, sequencing, FASTQ, QC, 분석 테이블, figure로 이어지는 흐름을 먼저 잡습니다. 도구를 외우기보다 파일이 어디서 생기고 어떤 의사결정을 남겨야 하는지 이해하는 것을 목표로 합니다.",
      },
      {
        title: "공통 작업 규칙",
        bullets: [
          "프로젝트마다 raw, processed, analysis, results, docs 폴더를 분리합니다.",
          "원본 데이터는 수정하지 않고, 모든 변환은 스크립트와 로그로 남깁니다.",
          "분석 노트에는 사용한 reference genome, annotation, software version을 함께 기록합니다.",
          "중요한 figure는 입력 파일, 코드, 생성 날짜가 추적되도록 관리합니다.",
        ],
      },
      {
        title: "분석 환경 체크리스트",
        bullets: [
          "서버 접속, conda 또는 mamba, R/RStudio, Python, Git 사용 가능 여부 확인",
          "FASTQC, MultiQC, STAR 또는 Salmon, samtools, bedtools 기본 명령 테스트",
          "공유 스토리지 권한과 백업 위치 확인",
          "프로젝트별 README 템플릿 복사",
        ],
      },
    ],
    methods: ["Project README", "Version logging", "Directory convention", "Weekly analysis note"],
    papers: [
      {
        title: "Ten Simple Rules for Reproducible Computational Research",
        note: "분석 재현성 원칙을 신입 교육의 공통 언어로 잡기 좋은 글입니다.",
        tags: ["reproducibility", "workflow"],
      },
      {
        title: "Good Enough Practices in Scientific Computing",
        note: "폴더 구조, 데이터 관리, 협업 습관을 현실적인 수준에서 정리합니다.",
        tags: ["data management", "collaboration"],
      },
    ],
  },
  {
    id: "sequencing-basics",
    accent: "#d7ecfb",
    title: "Sequencing Data Basics",
    summary:
      "FASTQ, quality score, adapter, alignment, reference genome, annotation처럼 모든 분석의 기반이 되는 개념을 다룹니다.",
    tags: ["FASTQ", "QC", "Reference"],
    sections: [
      {
        title: "핵심 개념",
        body:
          "대부분의 genomics 분석은 read가 어떤 샘플에서 왔고, 얼마나 신뢰할 수 있으며, reference 또는 feature에 어떻게 매핑되는지를 해석하는 과정입니다. FASTQ quality, duplication, insert size, mapping rate를 함께 보며 실험과 분석 양쪽의 원인을 나눠 생각합니다.",
      },
      {
        title: "QC에서 보는 지표",
        bullets: [
          "Per-base sequence quality와 read length distribution",
          "Adapter content와 overrepresented sequence",
          "Duplication level과 library complexity",
          "Mapping rate, multimapping rate, mitochondrial read fraction",
        ],
      },
      {
        title: "연구실 표준 기록",
        bullets: [
          "Sample sheet와 metadata dictionary를 프로젝트 시작 시점에 만듭니다.",
          "Reference genome build와 annotation release를 결과 파일 이름 또는 README에 적습니다.",
          "QC fail 기준은 프로젝트 성격에 맞게 명시하고 예외를 기록합니다.",
        ],
      },
    ],
    methods: ["FastQC", "MultiQC", "Cutadapt", "samtools flagstat", "Qualimap"],
    papers: [
      {
        title: "FastQC: A Quality Control Tool for High Throughput Sequence Data",
        note: "FASTQ 품질 리포트를 해석할 때 가장 자주 만나는 도구입니다.",
        tags: ["QC", "FASTQ"],
      },
      {
        title: "MultiQC: Summarize Analysis Results for Multiple Tools and Samples",
        note: "샘플 수가 많은 프로젝트에서 QC를 한 화면으로 요약하는 표준 도구입니다.",
        tags: ["QC", "reporting"],
      },
    ],
  },
  {
    id: "bulk-rna",
    accent: "#ffe1d2",
    title: "Bulk RNA-seq Workflow",
    summary:
      "실험 설계, count matrix 생성, normalization, differential expression, pathway 해석까지 bulk RNA-seq의 전체 흐름을 정리합니다.",
    tags: ["RNA-seq", "DEG", "Pathway"],
    sections: [
      {
        title: "분석 흐름",
        body:
          "Bulk RNA-seq은 샘플 간 평균 발현 차이를 안정적으로 추정하는 분석입니다. 실험 설계와 batch 구조가 결과 해석에 큰 영향을 주므로, count table을 만들기 전에 metadata와 contrast를 먼저 합의합니다.",
      },
      {
        title: "목차형 학습 순서",
        bullets: [
          "Library type, strandedness, paired-end 여부 확인",
          "Alignment 또는 pseudoalignment 선택",
          "Gene-level count matrix 생성",
          "Normalization과 dispersion 추정",
          "Differential expression과 pathway enrichment",
          "Volcano plot, heatmap, PCA, sample distance plot 작성",
        ],
      },
      {
        title: "결과 리뷰 포인트",
        bullets: [
          "PCA에서 group보다 batch가 강하게 보이는지 확인합니다.",
          "DEG 수가 너무 많거나 너무 적을 때 design formula와 QC를 다시 확인합니다.",
          "Pathway 결과는 gene universe, directionality, redundancy를 함께 봅니다.",
        ],
      },
    ],
    methods: ["STAR", "Salmon", "featureCounts", "DESeq2", "edgeR", "clusterProfiler"],
    papers: [
      {
        title: "STAR: Ultrafast Universal RNA-seq Aligner",
        note: "Splice-aware alignment의 대표 도구입니다.",
        tags: ["alignment", "RNA-seq"],
      },
      {
        title: "Moderated Estimation of Fold Change and Dispersion for RNA-seq Data with DESeq2",
        note: "Bulk RNA-seq differential expression 분석의 핵심 참고 논문입니다.",
        tags: ["DEG", "normalization"],
      },
      {
        title: "Salmon Provides Fast and Bias-aware Quantification of Transcript Expression",
        note: "Transcript-level quantification과 pseudoalignment 기반 workflow를 이해할 때 유용합니다.",
        tags: ["quantification", "transcriptome"],
      },
    ],
  },
  {
    id: "single-cell",
    accent: "#e9e1fb",
    title: "Single-cell and Spatial Genomics",
    summary:
      "Cell-level QC, normalization, batch integration, clustering, annotation, trajectory, spatial spot 해석을 단계별로 구성합니다.",
    tags: ["scRNA-seq", "Spatial", "Integration"],
    sections: [
      {
        title: "분석의 관점",
        body:
          "Single-cell 분석은 세포 상태와 조성을 동시에 다룹니다. 각 샘플의 세포 수, mitochondrial fraction, doublet 가능성, batch effect를 확인한 뒤, biological question에 맞는 resolution으로 cluster와 marker를 해석합니다.",
      },
      {
        title: "표준 목차",
        bullets: [
          "Cell filtering과 gene filtering 기준 정하기",
          "Normalization, variable feature selection, dimensional reduction",
          "Batch correction 또는 integration 전략 선택",
          "Clustering, marker gene, cell type annotation",
          "Condition별 cell composition과 expression 변화 비교",
          "Spatial data에서는 spot-level QC와 tissue image alignment 확인",
        ],
      },
      {
        title: "주의할 점",
        bullets: [
          "Cluster 이름은 marker evidence와 reference label을 함께 보고 정합니다.",
          "Integration은 batch를 줄이지만 biological signal도 함께 줄일 수 있습니다.",
          "Cell proportion 비교는 sample-level replicate를 기준으로 해석합니다.",
        ],
      },
    ],
    methods: ["Cell Ranger", "Seurat", "Scanpy", "Harmony", "SingleR", "Squidpy"],
    papers: [
      {
        title: "Comprehensive Integration of Single-Cell Data",
        note: "Seurat integration 개념과 anchor 기반 접근을 이해하는 데 좋습니다.",
        tags: ["Seurat", "integration"],
      },
      {
        title: "SCANPY: Large-scale Single-cell Gene Expression Data Analysis",
        note: "Python 기반 single-cell workflow의 대표 참고 문헌입니다.",
        tags: ["Scanpy", "workflow"],
      },
      {
        title: "The Dynamics and Regulators of Cell Fate Decisions are Revealed by Pseudotemporal Ordering",
        note: "Trajectory와 pseudotime 개념을 소개할 때 함께 읽기 좋습니다.",
        tags: ["trajectory", "pseudotime"],
      },
    ],
  },
  {
    id: "variants-epigenomics",
    accent: "#f7edbf",
    title: "Variant and Epigenomics Analysis",
    summary:
      "Variant calling, annotation, ChIP-seq, ATAC-seq, peak calling, motif analysis처럼 genome-level signal을 읽는 방법을 묶습니다.",
    tags: ["Variant", "ATAC-seq", "ChIP-seq"],
    sections: [
      {
        title: "공통 질문",
        body:
          "Variant와 epigenomics 분석은 reference genome 위의 위치 정보를 중심으로 생각합니다. 좌표계, genome build, BED/GTF/VCF/BAM format을 정확히 맞추는 것이 분석 품질의 출발점입니다.",
      },
      {
        title: "Variant 분석 목차",
        bullets: [
          "Read alignment와 duplicate marking",
          "Variant calling과 joint genotyping",
          "Filtering, annotation, prioritization",
          "Sample concordance와 contamination check",
        ],
      },
      {
        title: "Epigenomics 분석 목차",
        bullets: [
          "Library complexity, fragment size, TSS enrichment 확인",
          "Peak calling과 consensus peak set 생성",
          "Differential accessibility 또는 binding analysis",
          "Motif enrichment와 gene regulatory interpretation",
        ],
      },
    ],
    methods: ["BWA", "GATK", "bcftools", "MACS2", "DiffBind", "HOMER"],
    papers: [
      {
        title: "The Genome Analysis Toolkit: A MapReduce Framework for Analyzing Next-generation DNA Sequencing Data",
        note: "Variant calling workflow의 역사적 기반이 되는 GATK 논문입니다.",
        tags: ["variant", "GATK"],
      },
      {
        title: "Model-based Analysis of ChIP-Seq",
        note: "MACS peak calling의 원리를 이해하는 데 쓰기 좋습니다.",
        tags: ["ChIP-seq", "peak calling"],
      },
      {
        title: "Integrative Analysis of 111 Reference Human Epigenomes",
        note: "Epigenomic annotation과 regulatory landscape 해석의 큰 그림을 제공합니다.",
        tags: ["epigenome", "reference"],
      },
    ],
  },
  {
    id: "reporting",
    accent: "#f8d9df",
    title: "Reporting, Figure, and Paper Reading",
    summary:
      "분석 결과를 연구실 내부 미팅, figure draft, manuscript support 자료로 정리하는 방식을 다룹니다.",
    tags: ["Report", "Figure", "Papers"],
    sections: [
      {
        title: "보고의 기본 구조",
        body:
          "좋은 분석 보고서는 질문, 데이터, QC, 주요 결과, 남은 의사결정을 한 흐름으로 보여줍니다. 모든 figure는 해석 문장과 함께 제시하고, 다음 분석 액션을 명확히 남깁니다.",
      },
      {
        title: "Figure 체크리스트",
        bullets: [
          "축, 단위, group label, sample size가 보이는지 확인합니다.",
          "색상은 group 의미를 유지하고 figure마다 불필요하게 바꾸지 않습니다.",
          "통계 검정과 multiple testing correction을 legend 또는 note에 남깁니다.",
          "최종 figure는 벡터 또는 고해상도 파일로 저장합니다.",
        ],
      },
      {
        title: "논문 읽기 방식",
        bullets: [
          "질문, 데이터 타입, cohort, method, main figure, limitation 순서로 읽습니다.",
          "우리 프로젝트에 가져올 수 있는 분석 아이디어를 별도 목록으로 남깁니다.",
          "도구 논문은 입력, 출력, 가정, 실패 조건을 중심으로 정리합니다.",
        ],
      },
    ],
    methods: ["Quarto", "R Markdown", "ggplot2", "ComplexHeatmap", "GraphPad", "Illustrator"],
    papers: [
      {
        title: "The Grammar of Graphics",
        note: "데이터 시각화의 구조를 이해하는 기반 문헌입니다.",
        tags: ["visualization", "figure"],
      },
      {
        title: "Complex Heatmap Visualization",
        note: "Genomics figure에서 자주 쓰는 heatmap annotation과 layout 구성을 이해할 수 있습니다.",
        tags: ["heatmap", "R"],
      },
    ],
  },
];

const roadmap = [
  ["1", "데이터 이해", "샘플 정보, sequencing design, reference build를 먼저 맞춥니다."],
  ["2", "QC와 전처리", "분석 전에 품질 이슈와 제외 기준을 명확히 남깁니다."],
  ["3", "통계 분석", "질문에 맞는 model, contrast, replicate 단위를 선택합니다."],
  ["4", "해석과 보고", "Figure와 논문 근거를 연결해 다음 실험 결정을 돕습니다."],
];

const recentDocuments = [
  {
    title: "Bulk RNA-seq DEG Analysis Checklist",
    category: "RNA-seq",
    uploaded: "2026.05.10",
    owner: "Genomics Team",
    href: "#theme/bulk-rna",
  },
  {
    title: "Single-cell QC and Annotation Guide",
    category: "Single-cell",
    uploaded: "2026.05.08",
    owner: "Analysis Unit",
    href: "#theme/single-cell",
  },
  {
    title: "Sequencing Data Folder Convention",
    category: "Onboarding",
    uploaded: "2026.05.03",
    owner: "Lab Ops",
    href: "#theme/onboarding",
  },
];

const app = document.getElementById("app");
const flowCanvas = document.getElementById("flowCanvas");
const flowContext = flowCanvas?.getContext?.("2d");
let flowAnimationId = null;
let flowPoints = [];
let flowSize = { width: 0, height: 0, dpr: 1 };

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setHomeView(isHome) {
  document.body.classList.toggle("home-view", isHome);
  if (isHome) {
    startFlowBackground();
  } else {
    stopFlowBackground();
  }
}

function startFlowBackground() {
  if (!flowCanvas || !flowContext) return;

  resizeFlowCanvas();
  window.addEventListener("resize", resizeFlowCanvas);

  if (!flowAnimationId) {
    flowAnimationId = requestAnimationFrame(drawFlowBackground);
  }
}

function stopFlowBackground() {
  window.removeEventListener("resize", resizeFlowCanvas);
  if (flowAnimationId) {
    cancelAnimationFrame(flowAnimationId);
    flowAnimationId = null;
  }
}

function resizeFlowCanvas() {
  if (!flowCanvas || !flowContext) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  flowCanvas.width = Math.floor(width * dpr);
  flowCanvas.height = Math.floor(height * dpr);
  flowCanvas.style.width = `${width}px`;
  flowCanvas.style.height = `${height}px`;
  flowContext.setTransform(dpr, 0, 0, dpr, 0, 0);
  flowSize = { width, height, dpr };

  const columns = Math.max(90, Math.round(width / 8));
  const rows = Math.max(28, Math.round(height / 24));
  flowPoints = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      flowPoints.push({
        xRatio: column / Math.max(columns - 1, 1),
        yRatio: row / Math.max(rows - 1, 1),
        drift: Math.random() * Math.PI * 2,
        speed: 0.016 + Math.random() * 0.026,
        size: 0.45 + Math.random() * 1.35,
        opacity: 0.18 + Math.random() * 0.5,
      });
    }
  }
}

function drawFlowBackground(time) {
  if (!flowCanvas || !flowContext) return;

  const { width, height } = flowSize;
  const seconds = time * 0.001;
  const mobile = width < 760;
  const bandTop = mobile ? 0.16 : 0.34;
  const bandSpread = mobile ? 0.68 : 0.48;

  flowContext.clearRect(0, 0, width, height);
  const background = flowContext.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, "#171b21");
  background.addColorStop(0.58, "#171b21");
  background.addColorStop(1, "#11151a");
  flowContext.fillStyle = background;
  flowContext.fillRect(0, 0, width, height);

  const palette = [
    [207, 238, 231],
    [215, 236, 251],
    [233, 225, 251],
    [255, 225, 210],
  ];

  flowPoints.forEach((point, index) => {
    const layer = index % palette.length;
    const [r, g, b] = palette[layer];
    const stream = (point.xRatio + seconds * point.speed + layer * 0.035) % 1;
    const drift = Math.sin(seconds * 0.8 + point.drift) * (mobile ? 8 : 14);
    const x = stream * width + drift;
    const baseY = height * (bandTop + point.yRatio * bandSpread);
    const waveA = Math.sin(stream * 9.4 - seconds * 1.45 + point.yRatio * 3.4);
    const waveB = Math.cos(stream * 3.6 + seconds * 0.9 + layer);
    const y = baseY + waveA * height * (mobile ? 0.08 : 0.1) + waveB * height * 0.035;
    const center = mobile ? 0.46 : 0.44;
    const fade = Math.max(0, 1 - Math.abs(point.yRatio - center) * (mobile ? 1.3 : 1.55));
    const shimmer = 0.76 + Math.sin(seconds * 1.6 + point.drift) * 0.24;
    const alpha = Math.min(0.88, point.opacity * fade * shimmer * 1.22);

    if (alpha <= 0.02) return;

    flowContext.beginPath();
    flowContext.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    flowContext.arc(x, y, point.size, 0, Math.PI * 2);
    flowContext.fill();
  });

  for (let layer = 0; layer < 3; layer += 1) {
    const [r, g, b] = palette[layer + 1];
    flowContext.beginPath();
    for (let step = 0; step <= 160; step += 1) {
      const progress = step / 160;
      const x = progress * width;
      const y =
        height * ((mobile ? 0.33 : 0.48) + layer * (mobile ? 0.09 : 0.07)) +
        Math.sin(progress * 8 - seconds * (1.1 + layer * 0.18) + layer) * height * (mobile ? 0.075 : 0.085);
      if (step === 0) {
        flowContext.moveTo(x, y);
      } else {
        flowContext.lineTo(x, y);
      }
    }
    flowContext.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.16 - layer * 0.025})`;
    flowContext.lineWidth = 1.4;
    flowContext.stroke();
  }

  flowAnimationId = requestAnimationFrame(drawFlowBackground);
}

function themeCard(theme) {
  return `
    <a class="theme-card reveal" href="#theme/${theme.id}" style="--accent: ${theme.accent}">
      <h3>${escapeHtml(theme.title)}</h3>
      <p>${escapeHtml(theme.summary)}</p>
      <div class="theme-meta">
        ${theme.tags.map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`).join("")}
      </div>
    </a>
  `;
}

function paperItem(paper) {
  return `
    <article class="paper-item reveal">
      <h3>${escapeHtml(paper.title)}</h3>
      <p>${escapeHtml(paper.note)}</p>
      <div class="paper-tags">
        ${paper.tags.map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`).join("")}
      </div>
    </article>
  `;
}

function recentDocumentItem(document) {
  return `
    <a class="recent-document" href="${document.href}">
      <span class="document-category">${escapeHtml(document.category)}</span>
      <strong>${escapeHtml(document.title)}</strong>
      <span class="document-meta">
        <span>${escapeHtml(document.uploaded)}</span>
        <span>${escapeHtml(document.owner)}</span>
      </span>
    </a>
  `;
}

function renderLegacyHome() {
  const papers = themes.flatMap((theme) => theme.papers.map((paper) => ({ ...paper, theme: theme.title })));

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy reveal">
        <p class="eyebrow">Internal Knowledge Base</p>
        <h1>Genomics Research Team Guidebook</h1>
        <p class="hero-lead">
          신입 연구원이 데이터 구조, 분석 흐름, 연구실 규칙, 핵심 논문을 빠르게 익힐 수 있도록 만든
          내부용 genomics guidebook입니다.
        </p>
        <div class="hero-actions">
          <a class="primary-action" href="#themes">테마 보기</a>
          <a class="secondary-action" href="#library">논문 라이브러리</a>
        </div>
      </div>
      <aside class="hero-panel reveal" aria-label="Guidebook snapshot">
        <div class="genome-map" aria-hidden="true">
          <div class="track"><span></span><span></span><span></span></div>
          <div class="track"><span></span><span></span><span></span></div>
          <div class="track"><span></span><span></span><span></span></div>
          <div class="track"><span></span><span></span><span></span></div>
        </div>
        <div class="metric-strip">
          <div class="metric"><strong>${themes.length}</strong><span>core themes</span></div>
          <div class="metric"><strong>${papers.length}</strong><span>paper notes</span></div>
          <div class="metric"><strong>4</strong><span>workflow stages</span></div>
        </div>
      </aside>
    </section>

    <section class="section" id="themes">
      <div class="section-heading reveal">
        <h2>Guidebook Themes</h2>
        <p>각 테마는 목차형 서브페이지로 이어지고, 마지막에는 관련 논문과 읽을 포인트가 정리됩니다.</p>
      </div>
      <div class="search-panel reveal">
        <input id="themeSearch" type="search" placeholder="테마, 도구, 키워드 검색" aria-label="Search themes" />
      </div>
      <div class="theme-grid" id="themeGrid">
        ${themes.map(themeCard).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-heading reveal">
        <h2>Learning Roadmap</h2>
        <p>처음 합류한 연구원이 전체 흐름을 놓치지 않도록 공통 학습 순서를 짧게 배치했습니다.</p>
      </div>
      <div class="roadmap">
        ${roadmap
          .map(
            ([number, title, body], index) => `
              <article class="roadmap-step reveal" style="--accent: ${themes[index % themes.length].accent}">
                <span>${number}</span>
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(body)}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="section" id="library">
      <div class="section-heading reveal">
        <h2>Paper Library</h2>
        <p>테마별 페이지에 들어간 논문을 한 번에 훑어볼 수 있는 요약 목록입니다.</p>
      </div>
      <div class="paper-list">
        ${papers.slice(0, 8).map(paperItem).join("")}
      </div>
    </section>
  `;

  wireSearch();
  revealOnScroll();
}

function renderHomeLanding() {
  setHomeView(true);

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy reveal">
        <p class="eyebrow">Internal Knowledge Base</p>
        <h1>Genomics Research Team Guidebook</h1>
        <p class="hero-lead">
          신입 연구원이 데이터 구조, 분석 흐름, 연구실 규칙, 핵심 논문을 빠르게 익힐 수 있도록 만든
          내부용 genomics guidebook입니다.
        </p>
        <div class="hero-actions">
          <a class="primary-action" href="#themes">테마 보기</a>
          <a class="secondary-action" href="#library">논문 라이브러리</a>
        </div>
      </div>
      <aside class="hero-panel reveal" aria-label="Guidebook snapshot">
        <div class="board-header">
          <span class="document-kicker">Recently Uploaded</span>
          <h2>최근 업로드 문서</h2>
          <p>새로 추가된 가이드와 체크리스트를 빠르게 확인할 수 있습니다.</p>
        </div>
        <div class="recent-document-list">
          ${recentDocuments.map(recentDocumentItem).join("")}
        </div>
      </aside>
    </section>
  `;

  revealOnScroll();
}

function renderThemesPage() {
  setHomeView(false);

  app.innerHTML = `
    <section class="page-header reveal">
      <a class="back-link" href="#home">← 메인으로 돌아가기</a>
      <p class="eyebrow">Guidebook Index</p>
      <h1>Guidebook Themes</h1>
      <p>
        각 테마는 목차형 서브페이지로 이어지고, 마지막에는 관련 논문과 읽을 포인트가 정리됩니다.
        신입 연구원은 아래 로드맵 순서대로 읽으면 전체 분석 흐름을 빠르게 잡을 수 있습니다.
      </p>
    </section>

    <section class="section">
      <div class="search-panel reveal">
        <input id="themeSearch" type="search" placeholder="테마, 도구, 키워드 검색" aria-label="Search themes" />
      </div>
      <div class="theme-grid" id="themeGrid">
        ${themes.map(themeCard).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-heading reveal">
        <h2>Learning Roadmap</h2>
        <p>처음 합류한 연구원이 전체 흐름을 놓치지 않도록 공통 학습 순서를 짧게 배치했습니다.</p>
      </div>
      <div class="roadmap">
        ${roadmap
          .map(
            ([number, title, body], index) => `
              <article class="roadmap-step reveal" style="--accent: ${themes[index % themes.length].accent}">
                <span>${number}</span>
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(body)}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;

  wireSearch();
  revealOnScroll();
}

function sectionId(index) {
  return `section-${index + 1}`;
}

function renderTheme(theme) {
  setHomeView(false);

  app.innerHTML = `
    <section class="page-header reveal">
      <a class="back-link" href="#home">← 메인으로 돌아가기</a>
      <p class="eyebrow">${theme.tags.map(escapeHtml).join(" / ")}</p>
      <h1>${escapeHtml(theme.title)}</h1>
      <p>${escapeHtml(theme.summary)}</p>
    </section>

    <div class="page-layout">
      <article>
        ${theme.sections
          .map(
            (section, index) => `
              <section class="content-block reveal" id="${sectionId(index)}">
                <h2>${escapeHtml(section.title)}</h2>
                ${section.body ? `<p>${escapeHtml(section.body)}</p>` : ""}
                ${
                  section.bullets
                    ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
                    : ""
                }
              </section>
            `,
          )
          .join("")}

        <section class="content-block reveal" id="methods">
          <h2>주요 도구와 방법</h2>
          <ul class="method-list">
            ${theme.methods.map((method) => `<li>${escapeHtml(method)}</li>`).join("")}
          </ul>
        </section>

        <section class="content-block reveal" id="papers">
          <h2>관련 논문</h2>
          <div class="paper-list">
            ${theme.papers.map(paperItem).join("")}
          </div>
        </section>
      </article>

      <aside class="toc reveal" aria-label="Table of contents">
        <h2>목차</h2>
        ${theme.sections
          .map((section, index) => `<a href="#${sectionId(index)}">${escapeHtml(section.title)}</a>`)
          .join("")}
        <a href="#methods">주요 도구와 방법</a>
        <a href="#papers">관련 논문</a>
      </aside>
    </div>
  `;

  revealOnScroll();
  trackToc();
}

function renderLibrary() {
  setHomeView(false);

  const papers = themes.flatMap((theme) =>
    theme.papers.map((paper) => ({
      ...paper,
      tags: [theme.title, ...paper.tags],
    })),
  );

  app.innerHTML = `
    <section class="page-header reveal">
      <a class="back-link" href="#home">← 메인으로 돌아가기</a>
      <p class="eyebrow">Reading Map</p>
      <h1>Paper Library</h1>
      <p>연구실 guidebook에서 반복해서 등장하는 방법론 논문과 읽을 포인트를 한 곳에 모았습니다.</p>
    </section>
    <section class="section">
      <div class="search-panel reveal">
        <input id="paperSearch" type="search" placeholder="논문 제목, 테마, 키워드 검색" aria-label="Search papers" />
      </div>
      <div class="paper-list" id="paperGrid">
        ${papers.map(paperItem).join("")}
      </div>
    </section>
  `;

  const input = document.getElementById("paperSearch");
  const grid = document.getElementById("paperGrid");
  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    const filtered = papers.filter((paper) =>
      [paper.title, paper.note, ...paper.tags].join(" ").toLowerCase().includes(query),
    );
    grid.innerHTML = filtered.length
      ? filtered.map(paperItem).join("")
      : `<div class="empty-state">검색 결과가 없습니다.</div>`;
    revealOnScroll();
  });

  revealOnScroll();
}

function renderRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "home";
  const [route, id] = hash.split("/");

  if (route === "theme" && id) {
    const theme = themes.find((item) => item.id === id);
    if (theme) {
      renderTheme(theme);
    } else {
      renderHomeLanding();
    }
  } else if (route === "library") {
    renderLibrary();
  } else if (route === "themes") {
    renderThemesPage();
  } else {
    renderHomeLanding();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  app.focus({ preventScroll: true });
}

function wireSearch() {
  const input = document.getElementById("themeSearch");
  const grid = document.getElementById("themeGrid");
  if (!input || !grid) return;

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    const filtered = themes.filter((theme) =>
      [theme.title, theme.summary, ...theme.tags, ...theme.methods].join(" ").toLowerCase().includes(query),
    );

    grid.innerHTML = filtered.length
      ? filtered.map(themeCard).join("")
      : `<div class="empty-state">검색 결과가 없습니다.</div>`;
    revealOnScroll();
  });
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  items.forEach((item) => observer.observe(item));
}

function trackToc() {
  const tocLinks = Array.from(document.querySelectorAll(".toc a"));
  if (!tocLinks.length) return;

  tocLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(link.getAttribute("href"))?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const targets = tocLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tocLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-30% 0px -55% 0px" },
  );

  targets.forEach((target) => observer.observe(target));
}

window.addEventListener("hashchange", renderRoute);

renderRoute();
