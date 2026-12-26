-- Initial portfolio content. Each table is filled only if it is empty.
BEGIN;

INSERT INTO projects (title, description, tags, category, repo_url, impact, icon)
SELECT title, description, tags, category, repo_url, impact, icon FROM (VALUES
  (0, 'Customer Segmentation', 'Groups customers into four segments so marketing can treat them differently. Compares K-Means, Hierarchical and DBSCAN, then trains a classifier to assign new customers, served through FastAPI.', ARRAY['Clustering', 'Classification', 'FastAPI'], 'Machine Learning', 'https://github.com/omkargutal/customer-segmentation-end-to-end', ARRAY['Four named customer segments', 'Silhouette score 0.18 at four clusters, so the segments overlap'], 'Network'),
  (1, 'Apple Stock Forecasting', 'A team project testing whether ARIMA, SARIMA, XGBoost, LSTM and GRU can forecast Apple (AAPL) share prices, with a Streamlit dashboard.', ARRAY['Time series', 'Deep learning', 'Streamlit'], 'Deep Learning', 'https://github.com/omkargutal/Apple-Stock-Forecasting-System', ARRAY['Best model GRU, test RMSE 7.96', 'Repeating the previous close scores 3.56, so no model beat the baseline'], 'LineChart'),
  (2, 'DysarthriaCare (SpeechEase)', 'Detects dysarthric speech in recordings from the TORGO dataset using MFCC audio features and a Random Forest, with a Streamlit app that produces clearer speech.', ARRAY['Audio ML', 'Healthcare', 'Random Forest'], 'Machine Learning', 'https://github.com/omkargutal/DysarthriaCare', '{}', 'Activity'),
  (3, 'GPT Mini Studio', 'A local AI assistant running Qwen2.5-0.5B-Instruct through Hugging Face Transformers, with sign-in, chat history and credit limits.', ARRAY['LLM', 'Transformers', 'FastAPI'], 'NLP & GenAI', 'https://github.com/omkargutal/GPT-Mini-Studio', ARRAY['Credit-based rate limiting'], 'BrainCircuit'),
  (4, 'Documentation Voice Agent', 'Give it a documentation URL and it crawls and indexes the site, then answers questions from those pages in text and speech.', ARRAY['RAG', 'Qdrant', 'Gemini', 'Streamlit'], 'NLP & GenAI', 'https://github.com/omkargutal/customer-support-voice-agent', '{}', 'BrainCircuit'),
  (5, 'HomDocIQ', 'Reads mortgage and legal documents from OneDrive and produces an Excel report with each document''s type, a confidence level and a short summary.', ARRAY['Document AI', 'FastAPI', 'OCR'], 'NLP & GenAI', 'https://github.com/omkargutal/HomDocIQ', '{}', 'Code2'),
  (6, 'LineSync', 'Dubs a video into another language and matches the lip movements using open models on your own computer. Speech is transcribed with Whisper, and the script can be edited before dubbing.', ARRAY['Python', 'FastAPI', 'PyTorch', 'Whisper'], 'NLP & GenAI', '', '{}', 'Activity'),
  (7, 'Exorai', 'AI usage and cost tracking with a self-hosted gateway. It issues its own keys for local and cloud models, applies each key''s limits and records tokens and cost without storing prompts or replies.', ARRAY['Next.js', 'NestJS', 'PostgreSQL', 'LLM gateway'], 'NLP & GenAI', '', '{}', 'Code2'),
  (8, 'Iris MLOps Pipeline', 'A training pipeline on the Iris dataset covering data validation, feature engineering, experiment tracking, tests and CI/CD.', ARRAY['MLflow', 'Docker', 'GitHub Actions'], 'Machine Learning', 'https://github.com/omkargutal/ML-ops-Project1', '{}', 'Network')
) AS v(n, title, description, tags, category, repo_url, impact, icon)
WHERE NOT EXISTS (SELECT 1 FROM projects)
ORDER BY n;

INSERT INTO journey (role, company, location, duration, description)
SELECT role, company, location, duration, description FROM (VALUES
  (0, 'Data Scientist', 'SCIKIQ', 'On-site', 'Jun 2026 - Present', ARRAY['Design and build generative AI solutions for enterprise clients.', 'Assurant: developed AI and NLP solutions that analyse customer call and chat transcripts, surfacing key conversation patterns and insights to improve customer experience.', 'Delivered the Assurant solutions using Databricks, PySpark, Genie and Azure Data Factory.', 'Homera (current): contributing to a SaaS mortgage analysis platform that reviews loan documents, compares offers and identifies hidden fees and discrepancies.']),
  (1, 'Data Scientist', 'Ai Variant', 'Bengaluru, remote', 'Nov 2025 - Jun 2026', ARRAY['Built machine learning pipelines for predictive analytics, anomaly detection and time series forecasting, covering preprocessing, training, evaluation and deployment.', 'Improved forecasting and anomaly detection accuracy through feature engineering, hyperparameter tuning and statistical validation.', 'Processed large datasets with Python and SQL, with checks for data quality and reproducibility.', 'Evaluated models with RMSE, MAE, precision-recall and cross-validation.']),
  (2, 'GenAI Trainer (freelance)', 'TELUS Digital', '', 'Sep 2025 - Nov 2025', ARRAY['Trained and evaluated AI models on Project Sonic, with a focus on accuracy and real-world performance.']),
  (3, 'Research and Development Engineer (apprenticeship)', 'Philips', 'Pune', 'Aug 2024 - Jul 2025', ARRAY['Automated workflows in Python and managed product datasets and documentation.', 'Customised PTC Windchill workflows and improved the approval lifecycle.', 'Ran multilingual UI testing for enterprise releases and coordinated agile release activities.', 'Served as Product Data Owner for several global programmes.']),
  (4, 'Reliability Engineer (intern)', 'RSB Global', 'Pune', 'Jan 2024 - Feb 2024', ARRAY['Worked on reporting, analysis and supply chain management.'])
) AS v(n, role, company, location, duration, description)
WHERE NOT EXISTS (SELECT 1 FROM journey)
ORDER BY n;

INSERT INTO education (degree, institution, duration, details)
SELECT degree, institution, duration, details FROM (VALUES
  (0, 'Bachelor Of Engineering in ECE', 'Savitribai Phule Pune University', '2021 - 2025', 'First class with distinction - 7.62/10'),
  (1, 'Certificate Program in Data Science & Machine Learning', 'NASSCOM', '', 'Core machine learning concepts and data workflows.'),
  (2, 'OCI AI Foundations Associate', 'Oracle University', '', 'Certified in foundational AI concepts and cloud infrastructure.')
) AS v(n, degree, institution, duration, details)
WHERE NOT EXISTS (SELECT 1 FROM education)
ORDER BY n;

-- TODO: add real articles from /admin. The Writing section stays hidden until then.

COMMIT;
