export interface ResearchProject {
  id: string;
  number: string;
  title: string;
  field: string;
  competition: string;
  team: string;
  applicationId: string;
  summary: string;
  question: string;
  abstract: string;
  problemStatement: string;
  methodology: string;
  dataset: string;
  datasetDetails: {
    name: string;
    size: string;
    split: string;
    sampling?: string;
  };
  preprocessing: string[];
  model: string;
  modelArchitectureDetails: string[];
  hyperparameters: { [key: string]: string };
  evaluationMetrics: string[];
  results: {
    highlight: string;
    table?: { label: string; precision?: string; recall?: string; f1OrIou: string }[];
    summary: string;
  };
  discussionAndLimitations: string[];
  contribution: string;
  futureWork: string[];
  status: string;
  tags: string[];
  pdfFile: string;
  codeUrl: string | null;
  references: string[];
}

export const personal = {
  name: 'Farouq Hafizhuddin',
  initials: 'FH',
  avatar: './farouq-pfp.jpeg',
  role: 'High School Student · Machine Learning & Software',
  location: 'Kayseri, Türkiye',
  school: 'Uluslararası Kayseri İlahiyat Vakfı Anadolu İHL',
  scholarship: 'TDV Scholarship Recipient',
  email: 'hafizhuddinfarouq@gmail.com',
  github: 'https://github.com/zhuarv2',
  linkedin: 'https://www.linkedin.com/in/farouq-hafizhuddin-4ba223279/',
};

export const research: ResearchProject[] = [
  {
    id: 'polyp-segmentation',
    number: '01',
    title: 'Polyp Segmentation in Colonoscopy Images with ResUNet++',
    field: 'Medical Image Segmentation · Computer Vision',
    competition: 'TEKNOFEST AI in Health (Sağlıkta Yapay Zeka)',
    team: 'ChatGPTree',
    applicationId: '3321623',
    summary:
      'Compared segmentation models for finding colorectal polyps in colonoscopy frames, focusing on architectures that still generalize well on a small dataset.',
    question:
      'Which CNN encoder-decoder setup gives the most reliable polyp boundaries when training data is limited to a few hundred colonoscopy images?',
    abstract:
      'Finding polyps early during colonoscopy helps prevent colorectal cancer, but automated segmentation is hard when datasets are small and polyps vary widely in shape and color. We compared several models (U-Net, GAN-based setups, TransFuse, Mask R-CNN, and DeepLabV3+) on CVC-ClinicDB and chose ResUNet++, which combines a ResNet encoder with Squeeze-and-Excitation channel attention, ASPP multi-scale pooling, and attention gates.',
    problemStatement:
      'Polyps often look very similar to the surrounding tissue and appear in many different sizes. Because labeled medical datasets are small, standard segmentation models either overfit quickly or miss fine borders.',
    methodology:
      'We trained ResUNet++ in PyTorch on CVC-ClinicDB with an 80/20 train-validation split. To reduce overfitting, we built an Albumentations and OpenCV augmentation pipeline and normalized channels using the dataset mean and standard deviation.',
    dataset: 'CVC-ClinicDB (612 colonoscopy images, 384x288 px)',
    datasetDetails: {
      name: 'CVC-ClinicDB (Bernal et al., 2015)',
      size: '612 labeled colonoscopy frames (384x288 pixels)',
      split: '80% Training (490 images) / 20% Validation (122 images)',
    },
    preprocessing: [
      'Geometric augmentations: horizontal/vertical flips, rotations, and elastic/grid/optical distortions',
      'Color and lighting: brightness/contrast shifts, hue/saturation changes, CLAHE, and gamma correction',
      'Regularization: CoarseDropout and RandomResizedCrop to reduce overfitting',
      'Channel normalization using the mean and standard deviation computed from the training set',
    ],
    model: 'ResUNet++ (ResNet Encoder, SE Units, ASPP, Attention Blocks)',
    modelArchitectureDetails: [
      'ResNet encoder blocks keep gradients stable without adding too many parameters for a 612-image dataset',
      'Squeeze-and-Excitation (SE) units re-weight channels based on feature relevance',
      'Atrous Spatial Pyramid Pooling (ASPP) captures context at multiple scales using dilated convolutions',
      'Attention units highlight polyp areas and down-weight background tissue',
      'Skip connections pass fine spatial details directly from the encoder to the decoder',
    ],
    hyperparameters: {
      'Batch Size': '16',
      'Learning Rate': '5e-5',
      'Weight Decay': '1e-4',
      'Optimizer': 'AdamW',
      'Framework': 'PyTorch & Albumentations',
      'Environment': 'Google Colab & Kaggle GPU',
    },
    evaluationMetrics: ['Validation Intersection-over-Union (IoU)', 'Training & Validation Loss curves'],
    results: {
      highlight: 'Reached 90.27% validation IoU, ahead of AttentionU-Net (88.40%) and baseline ResU-Net.',
      table: [
        { label: 'ResUNet++ (Final Model)', f1OrIou: '90.27% IoU' },
        { label: 'DeepLabV3+ (Reference)', f1OrIou: '89.00% IoU' },
        { label: 'AttentionU-Net', f1OrIou: '88.40% IoU' },
        { label: 'TransFuse (Reference)', f1OrIou: '86.80% IoU' },
        { label: 'Mask R-CNN ResNet50 (Reference)', f1OrIou: '63.90% IoU' },
      ],
      summary:
        'ResUNet++ gave the cleanest masks on the validation set. EfficientNetB4 reached a slightly lower training loss, but ResUNet++ held up better on validation IoU and polyp edges.',
    },
    discussionAndLimitations: [
      'The ASPP block helped handle both small and large polyps without cropping or rescaling tricks.',
      'With only 612 frames, the model can still drop in accuracy on images from different colonoscopy cameras.',
      'It is heavier than a plain U-Net and needs a GPU to run at video frame rates.',
    ],
    contribution:
      'Worked on the model comparison, wrote the Albumentations augmentation and normalization pipeline, ran hyperparameter tests, and logged validation IoU results.',
    futureWork: [
      'Test generalization on other public polyp datasets such as Kvasir-SEG and BKAI-IGH',
      'Try quantization and pruning so the model can run faster on smaller hardware',
    ],
    status: 'TEKNOFEST 2024 AI in Health Critical Design Report (KRİTİK TASARIM RAPORU)',
    tags: ['Medical Imaging', 'Segmentation', 'ResUNet++', 'CVC-ClinicDB', 'PyTorch'],
    pdfFile: './research-papers/research1.pdf',
    codeUrl: null,
    references: [
      'Bernal et al. (2015). WM-DOVA Maps for Accurate Polyp Highlighting in Colonoscopy Videos. CMIG.',
      'Jha et al. (2019). ResUNet++: An Advanced Architecture for Medical Image Segmentation. IEEE ISM.',
      'Ronneberger et al. (2015). U-Net: Convolutional Networks for Biomedical Image Segmentation. MICCAI.',
      'Chen et al. (2018). Encoder-Decoder with Atrous Separable Convolution for Semantic Image Segmentation. ECCV.',
    ],
  },
  {
    id: 'ctr-regression',
    number: '02',
    title: 'Cardiothoracic Ratio Estimation from Chest X-Rays via CNN Regression',
    field: 'Medical Imaging · Landmark Regression',
    competition: 'TEKNOFEST AI in Health (Sağlıkta Yapay Zeka)',
    team: 'ChatGPTree',
    applicationId: '3321623',
    summary:
      'Trained a lightweight MobileNetV2 model to predict 6 anatomical landmark pairs directly from chest X-rays and compute the Cardiothoracic Ratio (CTR).',
    question:
      'Can a small CNN predict heart and ribcage coordinates accurately enough on 102 X-rays to measure CTR without full pixel segmentation?',
    abstract:
      'The Cardiothoracic Ratio (CTR) checks for heart enlargement by comparing heart width (A + B) to chest width (C). Instead of training a heavy pixel segmentation network, we treated CTR measurement as a 12-value coordinate regression task. We fine-tuned MobileNetV2 with SmoothL1Loss and AdamW to output 6 landmark pairs directly.',
    problemStatement:
      'A CTR above 50% in adults can point to cardiomegaly. Measuring it by hand takes time and varies between readers, while full segmentation models are heavier than necessary when only a few boundary points are needed.',
    methodology:
      'We replaced MobileNetV2’s classification layer with a 12-output linear layer predicting 6 (x, y) landmark pairs. Coordinates were rescaled to 224x224 inputs, normalized during training, and converted back to pixel coordinates at inference. SmoothL1Loss was used so noisy labels would not skew updates.',
    dataset: 'TEKNOFEST Chest X-Ray Dataset (102 images with 6 landmark pairs)',
    datasetDetails: {
      name: 'TEKNOFEST Health AI Radiograph Dataset',
      size: '102 frontal chest X-rays with coordinate annotations',
      split: '80% Training (82 images) / 20% Validation (20 images)',
      sampling: 'Resized to 224x224 with proportional coordinate rescaling',
    },
    preprocessing: [
      'Rescaled landmark coordinates proportionally to match the 224x224 input size',
      'Normalized target coordinates using training set mean and standard deviation',
      'Mild shifts and rotations that keep all landmarks inside the frame',
      'Contrast, brightness, CLAHE, Gaussian noise, and blur to make cardiac borders clearer',
      'CoarseDropout to stop the model from memorizing single local patches',
      'Standard ImageNet RGB normalization (mean [0.485, 0.456, 0.406], std [0.229, 0.224, 0.225])',
    ],
    model: 'MobileNetV2 Regression (12D Coordinate Head, SmoothL1Loss)',
    modelArchitectureDetails: [
      'Depthwise separable convolutions cut parameter count by roughly 8 to 9x compared to standard CNNs',
      'Inverted residual blocks expand and compress channels while keeping skip connections',
      'Linear bottlenecks avoid wiping out coordinate information with ReLU in narrow layers',
      'A final linear layer predicts all 12 continuous landmark values directly',
    ],
    hyperparameters: {
      'Batch Size': '8',
      'Learning Rate': '1e-5 initially, tuned to 1e-4',
      'Epochs': '95 epochs',
      'Loss Function': 'Smooth L1 Loss (Huber)',
      'Optimizer': 'AdamW',
      'Input Size': '224 x 224 x 3',
    },
    evaluationMetrics: ['Smooth L1 Loss', '1-MAPE for CTR error', 'F1 Score for cardiomegaly (>50% CTR)'],
    results: {
      highlight: 'Stable coordinate convergence across 95 epochs on 102 radiographs using pretrained MobileNetV2 and AdamW.',
      table: [
        { label: 'Backbone', f1OrIou: 'MobileNetV2 Regression' },
        { label: 'Loss Function', f1OrIou: 'Smooth L1 Loss' },
        { label: 'Evaluation Metrics', f1OrIou: 'F1 Score (CTR > 50%) & 1-MAPE' },
        { label: 'Model Size', f1OrIou: '8 to 9x fewer parameters vs standard CNN' },
      ],
      summary:
        'Switching from 1e-5 to 1e-4 with AdamW fixed slow early training, and Smooth L1 Loss kept predictions steady even when manual labels varied slightly.',
    },
    discussionAndLimitations: [
      'Predicting 12 coordinates directly is much faster and lighter than running pixel segmentation.',
      'With only 102 images, pretrained weights and strong regularization were necessary to avoid overfitting.',
      'Rotated or poorly positioned X-rays still reduce accuracy because the model assumes a frontal view.',
    ],
    contribution:
      'Wrote the PyTorch coordinate normalization and de-normalization code, built the augmentation pipeline, compared SGD, Adam, and AdamW runs, and plotted predicted vs. ground-truth landmarks.',
    futureWork: [
      'Train and test on larger public X-ray datasets such as MIMIC-CXR and CheXpert',
      'Add a simple pre-check to flag rotated or low-exposure radiographs before inference',
    ],
    status: 'TEKNOFEST 2024 AI in Health Critical Report (KRİTİK TASARIM RAPORU)',
    tags: ['Chest X-Ray', 'Landmark Regression', 'MobileNetV2', 'CTR', 'Transfer Learning'],
    pdfFile: './research-papers/research2.pdf',
    codeUrl: null,
    references: [
      'Sandler et al. (2018). MobileNetV2: Inverted Residuals and Linear Bottlenecks. CVPR.',
      'Alghamdi et al. (2020). Study of Cardiomegaly Using Chest X-ray. JRRAS.',
      'Loshchilov & Hutter (2019). Decoupled Weight Decay Regularization. ICLR.',
      'Yoshida et al. (2023). Deep Learning-Based CTR Measurement on Chest Radiograph. QIMS.',
    ],
  },
  {
    id: 'ecg-classification-design',
    number: '03',
    title: '12-Lead ECG Arrhythmia and Conduction Block Classification Architecture',
    field: 'Signal Processing · Time-Series Deep Learning',
    competition: 'TEKNOFEST AI in Health (Sağlık Sektöründe Yapay Zeka)',
    team: 'SanitasAI',
    applicationId: '4868006',
    summary:
      'Designed a dual-branch 1D-CNN and TCN architecture with temporal attention pooling to classify 12-lead ECG recordings on the PTB-XL dataset.',
    question:
      'How can a single model pick up both sharp single-beat waveform shapes (like QRS complexes) and slower multi-beat rhythm patterns across 12 ECG leads?',
    abstract:
      'Different heart conditions show up at different time scales in an ECG. Conduction blocks change the shape of individual beats, while arrhythmias change rhythm across several seconds. In this design report, we paired a 1D-CNN branch for local wave shapes with a dilated Temporal Convolutional Network (TCN) branch for longer rhythm context, evaluated on 21,799 12-lead recordings from PhysioNet PTB-XL.',
    problemStatement:
      'Plain 1D-CNNs have a limited receptive field for long rhythm changes, while RNNs and LSTMs are slower to train on 5,000-step sequences. Classifying 12-lead ECGs well needs both short-range detail and long-range sequence context.',
    methodology:
      'We used 10-second 12-lead ECG recordings resampled to 500 Hz and grouped SCP-ECG diagnostic labels into three classes: Normal Sinus Rhythm, Arrhythmias (AFIB, AFL, SVT), and Conduction Disorders (LBBB, RBBB, AV blocks). We compared class-weighted loss against weighted sampling and added temporal attention pooling.',
    dataset: 'PhysioNet PTB-XL (21,799 12-lead ECG records from 18,869 patients)',
    datasetDetails: {
      name: 'PhysioNet PTB-XL ECG Database (Wagner et al., 2020)',
      size: '21,799 10-second records (18,869 patients, ages 0 to 95)',
      split: '80% Training / 10% Validation / 10% Test',
      sampling: '500 Hz, 16-bit resolution, 12 leads',
    },
    preprocessing: [
      'Linear interpolation to fill missing or NaN values per lead',
      'Resampling all recordings to 500 Hz',
      '4th-order Butterworth bandpass filter (0.5 to 40 Hz) to cut baseline drift and muscle noise',
      'Padding or trimming each signal to exactly 5,000 samples (10 seconds)',
      'Per-lead z-score normalization (zero mean, unit variance)',
    ],
    model: 'Dual-Branch 1D-CNN + TCN with Temporal Attention Pooling',
    modelArchitectureDetails: [
      '1D-CNN branch captures short-range details like QRS width, amplitude, and ST changes',
      'TCN branch uses dilated convolutions to cover the full 10-second recording without recurrence',
      'Temporal attention pooling weights the most informative segments in time (+2% Macro F1)',
      'Softmax head predicts Normal, Arrhythmia, or Conduction Disorder',
    ],
    hyperparameters: {
      'Sampling Rate': '500 Hz (5,000 samples/lead)',
      'Input Channels': '12 leads (I, II, III, aVR, aVL, aVF, V1 to V6)',
      'Bandpass Filter': '0.5 to 40.0 Hz (4th-order Butterworth)',
      'Class Split': 'Normal 59.4%, Arrhythmia 23.5%, Conduction 17.1%',
      'Primary Metric': 'Macro F1 Score',
    },
    evaluationMetrics: ['Macro F1 Score', 'Confusion Matrix', 'Temporal Attention Weight Inspection'],
    results: {
      highlight: 'Reached 83.2% Macro F1 on validation and 81.7% Macro F1 on the test split.',
      table: [
        { label: 'Validation Macro F1', f1OrIou: '83.20%' },
        { label: 'Test Macro F1', f1OrIou: '81.70%' },
        { label: 'Temporal Attention Gain', f1OrIou: '+2.0% F1' },
        { label: 'Normal Rhythm Detection', f1OrIou: 'High Precision & Recall' },
      ],
      summary:
        'The model separated Normal rhythms and Arrhythmias cleanly. Most errors happened between mild conduction disorders and normal tracings when waveform shifts were small.',
    },
    discussionAndLimitations: [
      'Checking the attention weights showed the model focused mostly on QRS complexes and irregular beat intervals.',
      'The dataset imbalance (59.4% Normal vs 17.1% Conduction) worked fine without heavy oversampling.',
      'Borderline conduction delays still vary a lot from patient to patient.',
    ],
    contribution:
      'Helped write the Critical Design Report, reviewed prior ECG deep learning papers, compared candidate architectures, and inspected attention weight outputs.',
    futureWork: [
      'Move from 3 broad superclasses to finer multi-label diagnosis',
      'Test adding basic patient metadata like age and sex before the final layer',
    ],
    status: 'TEKNOFEST 2024 AI in Health Proje Sunum Raporu (CRITICAL DESIGN REPORT)',
    tags: ['ECG', 'TCN', '1D-CNN', 'PTB-XL', 'Attention'],
    pdfFile: './research-papers/research3.pdf',
    codeUrl: null,
    references: [
      'Wagner et al. (2020). PTB-XL, a large publicly available electrocardiography dataset. Scientific Data.',
      'Gaurhar, Tiwari & Deora. Large-kernel 1D-CNN for ECG conduction and rhythm classification.',
      'Yaser et al. Temporal Convolutional Networks combined with GCN for multi-lead arrhythmia diagnosis.',
      'Bai, Kolter & Koltun (2018). An Empirical Evaluation of Generic Convolutional and Recurrent Networks for Sequence Modeling.',
    ],
  },
  {
    id: 'ecg-classification-detail',
    number: '04',
    title: '5-Class 12-Lead ECG Classification with a Hybrid TCN-CNN',
    field: 'Signal Processing · Multi-Class Classification',
    competition: 'TEKNOFEST AI in Health (Sağlık Sektöründe Yapay Zeka)',
    team: 'SanitasAI',
    applicationId: '4868006',
    summary:
      'Trained and evaluated a hybrid CNN-TCN model on 5,000 balanced 12-lead ECG recordings across 5 classes, using 5-fold cross-validation and gradient saliency maps.',
    question:
      'How well does a shared CNN-TCN model separate Normal, AFIB, AFL, LBBB, and RBBB recordings on a balanced 5-class ECG benchmark?',
    abstract:
      'This detail report covers our full 5-class ECG classification pipeline on the 5,000-sample TEKNOFEST competition dataset (Normal, AFIB, AFL, LBBB, and RBBB). After removing 19 corrupted recordings and applying Butterworth bandpass filtering and time-domain augmentations, we evaluated the hybrid CNN-TCN with stratified 5-fold cross-validation. It reached 81.25% Test Macro F1, and 12-lead gradient saliency maps confirmed it relied on QRS regions.',
    problemStatement:
      'Telling AFIB apart from AFL, and LBBB apart from RBBB, requires noticing both subtle single-beat changes (like QRS widening) and rhythm regularity over the full 10-second strip.',
    methodology:
      'We split 5,000 balanced records (1,000 per class) into 3,500 train, 750 validation, and 750 test samples after auditing and removing 19 broken files. Models were trained with stratified 5-fold cross-validation and early stopping (patience 10, max 100 epochs). We logged per-class precision, recall, F1, confusion matrices, and gradient saliency maps.',
    dataset: 'TEKNOFEST Balanced 12-Lead ECG Dataset (5,000 recordings)',
    datasetDetails: {
      name: 'TEKNOFEST Health AI 5-Class Competition Dataset',
      size: '5,000 records (1,000 each: Normal, AFIB, AFL, LBBB, RBBB)',
      split: '3,500 Train (700/class) · 750 Val (150/class) · 750 Test (150/class)',
      sampling: '500 Hz, 10 seconds (5,000 samples x 12 leads)',
    },
    preprocessing: [
      'Removed 19 corrupted recordings found during data checks (2 Normal, 8 AFIB, 5 AFL, 2 RBBB, 2 LBBB)',
      'Linear interpolation for NaN samples per electrode',
      'Resampled every recording to 500 Hz',
      '4th-order Butterworth bandpass filter (0.5 to 40 Hz) to remove drift and noise',
      'Padded or trimmed signals to 5,000 samples (10 seconds)',
      'Per-lead z-score normalization',
      'Augmentations: amplitude scaling, Gaussian noise, time shifts, baseline drift simulation, time masking, and mild stretching',
    ],
    model: 'Hybrid 1D-CNN + TCN (12-Lead Fusion)',
    modelArchitectureDetails: [
      '1D-CNN branch extracts local wave shapes (QRS complexes, P waves, T waves, ST segments)',
      'TCN branch uses dilated causal convolutions to span the full 5,000-sample strip',
      'Processes all 12 leads together to pick up cross-lead patterns',
      'Fully connected classification head with Cross-Entropy loss across the 5 classes',
    ],
    hyperparameters: {
      'Optimizer': 'Adam / AdamW with weight decay',
      'Loss Function': 'Categorical Cross-Entropy',
      'Validation': 'Stratified 5-Fold Cross-Validation',
      'Max Epochs': '100 (Early Stopping, patience 10 on Val Macro F1)',
      'Classes': '5 (Normal, AFIB, AFL, LBBB, RBBB)',
    },
    evaluationMetrics: ['Macro F1 Score', 'Macro Precision', 'Macro Recall', 'Confusion Matrix', 'Gradient Saliency Maps'],
    results: {
      highlight: 'Reached 81.25% Test Macro F1, with strong scores on Normal (93.55%), LBBB (91.61%), and RBBB (89.77%).',
      table: [
        { label: 'Normal (Sinus Rhythm)', precision: '90.63%', recall: '96.67%', f1OrIou: '93.55% F1' },
        { label: 'LBBB (Left Bundle Branch)', precision: '88.75%', recall: '94.67%', f1OrIou: '91.61% F1' },
        { label: 'RBBB (Right Bundle Branch)', precision: '88.89%', recall: '90.67%', f1OrIou: '89.77% F1' },
        { label: 'AFIB (Atrial Fibrillation)', precision: '66.86%', recall: '75.33%', f1OrIou: '70.85% F1' },
        { label: 'AFL (Atrial Flutter)', precision: '72.22%', recall: '52.00%', f1OrIou: '60.47% F1' },
        { label: 'Overall Macro Average', precision: '81.47%', recall: '81.87%', f1OrIou: '81.25% Macro F1' },
      ],
      summary:
        'The model scored above 89% F1 on Normal, LBBB, and RBBB. The main weak spot was telling AFIB and AFL apart: 54 AFL test samples were predicted as AFIB because their atrial patterns look very close in 10-second clips.',
    },
    discussionAndLimitations: [
      'Gradient saliency maps peaked around QRS windows (roughly 0 to 0.3s, 2.5 to 2.8s, 4.5 to 4.9s, and 8.4 to 8.7s), showing the model used real ECG features rather than noise.',
      'Separating AFIB from AFL was the hardest part due to overlapping flutter and fibrillation patterns over short 10-second windows.',
      'Filtering out the 19 broken recordings early stopped training loss from spiking.',
    ],
    contribution:
      'Helped build the preprocessing pipeline (Butterworth filter and z-score normalization), audited the dataset to catch 19 corrupted files, ran training experiments, and analyzed the confusion matrix and saliency maps.',
    futureWork: [
      'Add explicit R-R interval features to better separate AFIB from AFL',
      'Experiment with beat-level segmentation paired with attention layers',
    ],
    status: 'TEKNOFEST 2024 AI in Health Proje Detay Raporu (DETAIL REPORT)',
    tags: ['ECG', 'AFIB & AFL', 'LBBB & RBBB', 'TCN-CNN', 'Saliency Maps'],
    pdfFile: './research-papers/research4.pdf',
    codeUrl: null,
    references: [
      'Bai et al. (2018). An Empirical Evaluation of Generic Convolutional and Recurrent Networks for Sequence Modeling.',
      'Loshchilov & Hutter (2019). Decoupled Weight Decay Regularization. ICLR.',
      'Shorten & Khoshgoftaar (2019). A survey on Image Data Augmentation for Deep Learning.',
      'Hannun et al. (2019). Cardiologist-level arrhythmia detection and classification in ambulatory electrocardiograms using a deep neural network. Nature Medicine.',
    ],
  },
];

export const projects = [
  {
    id: 'trainer-app',
    title: 'Trainer App',
    subtitle: 'Workout & Weekly Training Planner (PWA)',
    description:
      'A web app I built from scratch for planning weekly workouts, running through daily routines, and keeping a log of past sessions. It works as an installable PWA with a FastAPI backend and runs live on my Ubuntu server.',
    problem:
      'Keeping workouts in scattered notes apps makes it annoying to see what is planned for today and what you did last week. I wanted one simple app that loads fast on a phone and keeps everything in one place.',
    features: [
      'Weekly Planner: assign exercises and routines to each day of the week',
      'Today View: opens directly to the workout scheduled for the current day',
      'Session History: save completed workouts with dates and short notes',
      'Installable PWA: service worker caching so it opens quickly on mobile',
      'Dark & Light Themes: saved in local storage with instant switching',
      'User Accounts: JWT token authentication with persistent or session login',
    ],
    learned:
      'Building and hosting Trainer App taught me how full-stack apps work outside of localhost: designing REST endpoints with FastAPI, handling JWT auth cleanly on the client, setting up Nginx reverse proxy on Ubuntu, and configuring a PWA manifest and service worker.',
    stack: [
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'PWA (Service Worker)',
      'FastAPI Backend',
      'JWT Authentication',
      'Nginx & Ubuntu',
    ],
    liveUrl: 'https://trainerapp.driveme.id',
    sourceUrl: null,
    tags: ['PWA', 'Full-Stack', 'FastAPI', 'Nginx & Linux'],
  },
];

export const skills = {
  programming: [
    { name: 'Python', note: 'Main language for ML work, PyTorch training scripts, NumPy, SciPy, and data prep' },
    { name: 'TypeScript', note: 'Typed React components and frontend projects' },
    { name: 'JavaScript (ES6+)', note: 'Vanilla JS web apps, DOM handling, async fetch calls, and service workers' },
    { name: 'HTML5 & CSS3', note: 'Responsive layouts, Tailwind CSS, and light/dark theming' },
  ],
  ml: [
    { name: 'Convolutional Neural Networks (CNNs)', note: '1D CNNs for ECG signals and 2D CNNs for medical images' },
    { name: 'Residual Networks (ResNet)', note: 'Feature extraction backbones and residual skip connections' },
    { name: 'U-Net & ResUNet++', note: 'Encoder-decoder segmentation with ASPP and SE channel attention' },
    { name: 'Temporal Convolutional Networks (TCN)', note: 'Dilated causal convolutions for long ECG sequences' },
    { name: 'MobileNetV2 Regression', note: 'Lightweight CNN fine-tuning for anatomical landmark prediction' },
    { name: 'Transfer Learning', note: 'Adapting pretrained weights to small medical datasets' },
  ],
  frameworks: [
    { name: 'PyTorch', note: 'Custom datasets, training loops, loss functions, and model evaluation' },
    { name: 'NumPy & SciPy', note: 'Array manipulation, signal filtering, and preprocessing' },
    { name: 'Albumentations & OpenCV', note: 'Image augmentations, coordinate rescaling, and CLAHE' },
    { name: 'FastAPI & REST APIs', note: 'Backend endpoints, request validation, and JWT auth' },
  ],
  concepts: [
    { name: 'Digital Signal Processing (DSP)', note: 'Butterworth bandpass filtering (0.5 to 40 Hz), z-score normalization, and NaN cleanup' },
    { name: 'Loss Functions & Optimizers', note: 'Smooth L1 Loss, Cross-Entropy, AdamW, and learning rate tuning' },
    { name: 'Model Interpretability', note: 'Gradient saliency maps and temporal attention weight checks' },
    { name: 'Evaluation & Validation', note: 'Stratified 5-fold cross-validation, Macro F1, IoU, 1-MAPE, and confusion matrices' },
  ],
};
