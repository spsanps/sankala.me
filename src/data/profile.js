// The three papers on the CV, newest first. Google Scholar (scholarUrl in links.js) also lists a 2019 IEEE
// paper on transfer learning for power quality that is not on the CV.
// Scholar shows "Power Quality Event Classification using Transfer Learning on Images", 2019 IEEE International
// Conference on Intelligent Techniques in Control… (venue cut off there).
// TODO(San): add it here once its exact venue is confirmed; no source in the repos has it.
export const publications = [
  { id: 'embodied-agents', year: '2025', title: 'Evaluator-Guided LLM Distillation for Embodied Agent Decision-Making', authors: 'C. Pradeep and S. P. Kumar Sreekala', venue: 'NeurIPS 2025 Workshop on Foundation Models Meet Embodied Agents (FMEA)', note: 'First place in the Embodied Agent Interface Challenge, as team AxisTilted2.', links: [['https://openreview.net/pdf?id=gABfrJI5ni', 'Research paper'], ['/notes/eai-challenge', 'Read the write-up']] },
  { id: 'zinify', year: '2023', title: 'ZINify: Transforming Research Papers into Engaging Zines with Large Language Models', authors: 'J. Shriram and S. P. Kumar Sreekala', venue: 'ACM UIST ’23 Adjunct', note: 'People’s Choice Honorable Mention, Student Innovation Contest.', writeup: '/notes/zinify', links: [['https://dl.acm.org/doi/abs/10.1145/3586182.3625118', 'Research paper'], ['https://jaidevshriram.com/zinify-uist/', 'See the project']] },
  { id: 'power-quality', year: '2019', title: 'Power Quality Event Classification Using Long Short-Term Memory Networks', authors: 'S. K. G. Manikonda, J. Santhosh, S. P. Kumar Sreekala, S. Gangwani, and D. N. Gaonkar', venue: 'IEEE DISCOVER 2019', note: 'Best Paper Award.', writeup: '/notes/power-quality', links: [['/documents/certificates/24_DISCOVER_BestPaper%20(2).pdf', 'Award certificate']] },
];
export const experience = [
  { organization: 'eBay', date: 'April 2024 – present', role: 'Applied Researcher 1 (SE3) · Knowledge Extraction for Search', details: [
    'Drove adoption of small multimodal model (SLM)-based generative information extraction at scale (100M+ listings/month), designing and building pipelines that improve on legacy NER and dictionary-based methods.',
    'Built multimodal agents and workflow pipelines that generate synthetic training and evaluation data using open-source large language and multimodal models (LLMs, LMMs) to accelerate data and model iteration.',
    'Developed deep learning models for classification, confidence scoring, and bounding-box detection to augment the LLM/SLM information extraction pipeline, improving extraction accuracy and field coverage.',
  ] },
  { organization: 'Texas Instruments', date: 'July 2019 – July 2022', role: 'ASIC Digital Design Engineer', details: [
    'Physical design for four taped-out power management ICs: timing closure (STA), power, and EM/IR reliability signoff.',
    'RTL design of custom floating-point multipliers and a system ALU achieving 40% area reduction versus comparable Cadence IP; plus RTL for PMBus protocol and GPIO control IP.',
    'Automated physical design flows in Python/TCL, cutting tape-out time by 2×.',
  ] },
];
export const education = [
  { institution: 'University of California San Diego', degree: 'MS, Computer Science & Engineering', date: '2022–2024', detail: 'AI/ML specialization. Probabilistic reasoning, reinforcement learning, deep generative models, and recommender systems. Research with Julian McAuley’s group; teaching assistant for recommender systems and data mining.' },
  { institution: 'National Institute of Technology Karnataka', degree: 'B.Tech, Electrical & Electronics Engineering', date: '2015–2019', detail: 'Power-quality classification with deep learning, Kaggle competitions, and the Amateur Astronomy Club.' },
];
// Talks, competitions and awards, newest first, as on the CV PDF (resume, December 2026). The CV page
// shows the year, title and detail; the Research page (/research) shows the competitions with their
// result, event, method and links, and the talks. One list, so the two pages cannot disagree.
export const honors = [
  { id: 'realpde-track2', kind: 'competition', year: '2026', date: 'Dec 2026', title: '3rd place · NeurIPS 2026 RealPDE Competition', detail: 'Test-Time Adaptation track (bronze, tied third). Invited oral and poster.',
    result: '3rd place (tied), bronze medal', event: 'NeurIPS 2026 RealPDE Competition, Track 2: long-term test-time adaptation', with: 'With Chin, as team AxisTilted2. Invited oral and poster at the NeurIPS 2026 workshop.',
    method: 'A small forecaster of real wind-tunnel flow that adapts while it runs, with no gradient steps: online memories, each updated in closed form, correct the forecast only as far as the evidence supports.',
    links: [['https://github.com/spsanps/realpde-axistilted2', 'Code'], ['/notes/its-just-possible', 'Write-up'], ['https://realpdecompetition.github.io/', 'Competition']],
    talk: { date: '11 Dec 2026', title: 'Gradient-Free Test-Time Adaptation with Evidence-Gated Online Memories for Long-Horizon Flow Forecasting', venue: 'Invited oral, NeurIPS 2026 RealPDE Competition workshop, online', links: [] } },
  { id: 'realpde-track1', kind: 'competition', year: '2026', date: 'Dec 2026', title: '6th place · NeurIPS 2026 RealPDE Competition', detail: 'Sim2Real track (tied sixth). Invited poster.',
    result: '6th place (tied)', event: 'NeurIPS 2026 RealPDE Competition, Track 1: sim-to-real', with: 'With Chin, as team AxisTilted2. Invited poster.',
    method: 'A compact forecaster (1.47M parameters) of measured airflow behind an airfoil, trained on simulated and measured flows and improved over generations by self-distillation, with a loss that copies the competition’s score.',
    links: [['https://github.com/spsanps/realpde-axistilted2', 'Code'], ['/notes/its-just-possible', 'Write-up']] },
  { id: 'iros-origami', kind: 'competition', year: '2026', date: 'Sep 2026', title: '2nd place · IROS 2026 Robotic Origami Challenge', detail: 'Dexterous bimanual paper folding.',
    result: '2nd place', event: 'IROS 2026 Robotic Origami Challenge, dexterous bimanual paper folding (Pittsburgh)', with: 'Solo entry, as team AxisTilted2.',
    method: 'A 62-million-parameter policy that sees, feels touch and moves two robot hands, with a flow-matching action head, trained only on the public demonstrations; it folded the first two stages of a paper plane.',
    links: [['/notes/iros-2026-origami', 'Write-up'], ['/media/iros-2026/second-place-16x9.mp4', 'Video'], ['https://github.com/spsanps/kami', 'kami paper simulator (code)'], ['https://robotic-origami-challenge.github.io/', 'Challenge']] },
  { id: 'tartan-imu', kind: 'competition', year: '2026', date: 'Sep 2026', title: '5th place · IROS 2026 TartanIMU Challenge', detail: 'Multi-platform inertial odometry; 5th of 131 teams.',
    result: '5th of 131 teams', event: 'IROS 2026 TartanIMU Challenge, multi-platform inertial odometry', with: 'With Chin.',
    method: 'One model estimates velocity from one second of raw motion-sensor data, across a car, a legged robot, a drone and a walking person.',
    links: [] },
  { id: 'ai-collective', kind: 'talk', year: '2026', date: 'Mar 2026', title: 'Invited talk · The AI Collective Research Roundtable', detail: 'San Francisco, on the EAI Challenge win.',
    talk: { title: 'On winning the NeurIPS 2025 Embodied Agent Interface Challenge', venue: 'Invited talk, The AI Collective Research Roundtable, San Francisco', links: [['/notes/eai-challenge', 'Write-up']] } },
  { id: 'eai-challenge', kind: 'competition', year: '2025', date: 'Dec 2025', title: 'First place · EAI Challenge', detail: 'Embodied Agent Interface Challenge at the NeurIPS FMEA Workshop. Team AxisTilted2. Presented the winning solution at the workshop.',
    result: '1st place', event: 'NeurIPS 2025 Embodied Agent Interface Challenge (FMEA workshop)', with: 'With Chin, as team AxisTilted2.',
    method: 'A language model in a loop with the benchmark’s own evaluator generated training data, and a model distilled from that data won.',
    links: [['https://openreview.net/pdf?id=gABfrJI5ni', 'Paper'], ['https://foundation-models-meet-embodied-agents.github.io/eai_challenge/slides/AxisTilted2.pdf', 'Slides'], ['/notes/eai-challenge', 'Write-up'], ['https://foundation-models-meet-embodied-agents.github.io/eai_challenge/', 'Challenge']],
    talk: { title: 'Evaluator-Guided LLM Distillation for Embodied Agent Decision-Making', venue: 'Winning-solution presentation (oral), NeurIPS 2025 Workshop on Foundation Models Meet Embodied Agents (FMEA)', links: [['https://openreview.net/pdf?id=gABfrJI5ni', 'Technical report'], ['https://foundation-models-meet-embodied-agents.github.io/eai_challenge/slides/AxisTilted2.pdf', 'Slides'], ['/notes/eai-challenge', 'Write-up']] } },
  { id: 'uist-2023', kind: 'competition', year: '2023', date: 'Oct 2023', title: 'People’s Choice Honorable Mention · ACM UIST 2023', detail: 'ZINify, Student Innovation Contest.',
    result: 'People’s Choice Honorable Mention', event: 'ACM UIST 2023 Student Innovation Contest', with: 'With Jaidev Shriram.',
    method: 'ZINify: a language-model pipeline that turns a research paper into an illustrated zine.',
    links: [['https://jaidevshriram.com/zinify-uist/', 'Project'], ['https://github.com/spsanps/zinify-uist', 'Code'], ['/notes/zinify', 'Write-up']] },
  { id: 'ebay-ml-challenge', kind: 'competition', year: '2023', date: 'Jan 2023', title: 'First of 591 teams · eBay University ML Challenge', detail: '2022 competition; results announced January 2023.',
    result: '1st of 591 teams', event: 'eBay 2022 University Machine Learning Challenge',
    method: 'Named-entity extraction from product titles with DeBERTa-v3 and K-fold ensembling.',
    links: [['https://innovation.ebayinc.com/stories/ebay-announces-winners-of-4th-annual-machine-learning-challenge/', 'Announcement']] },
  { id: 'ieee-discover', kind: 'award', year: '2019', date: 'Aug 2019', title: 'Best Paper · IEEE DISCOVER', detail: 'Power quality event classification using LSTM.' },
  { id: 'kaggle', kind: 'competition', year: '2018', date: '2018', title: 'Kaggle Competitions Expert', detail: 'Silver: 98th of 2,380 teams (top 5%). Bronze: 312th of 4,539 teams (top 7%).',
    result: 'Competitions Expert', event: 'Kaggle',
    method: 'A silver medal (98th of 2,380 teams, top 5%) and a bronze (312th of 4,539, top 7%).',
    links: [['https://kaggle.com/spsanps', 'Profile']] },
];
