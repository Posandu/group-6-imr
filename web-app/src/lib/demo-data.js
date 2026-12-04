export const users = [
	{
		user_id: 1,
		email: 'admin@aifreelance.lk',
		password_hash: 'demo',
		phone: '0771234567',
		account_status: 'Active',
		created_at: '2026-01-05T09:00:00'
	},
	{
		user_id: 2,
		email: 'manager@aifreelance.lk',
		password_hash: 'demo',
		phone: '0772345678',
		account_status: 'Active',
		created_at: '2026-01-05T09:10:00'
	},
	{
		user_id: 3,
		email: 'nimal.perera@gmail.com',
		password_hash: 'demo',
		phone: '0711122334',
		account_status: 'Active',
		created_at: '2026-02-11T14:22:00'
	},
	{
		user_id: 4,
		email: 'ayesha.fernando@gmail.com',
		password_hash: 'demo',
		phone: '0759988776',
		account_status: 'Active',
		created_at: '2026-02-19T10:05:00'
	},
	{
		user_id: 5,
		email: 'kasun.j@outlook.com',
		password_hash: 'demo',
		phone: '0763344556',
		account_status: 'Active',
		created_at: '2026-03-02T08:40:00'
	},
	{
		user_id: 6,
		email: 'priya.raman@gmail.com',
		password_hash: 'demo',
		phone: '0704455667',
		account_status: 'Active',
		created_at: '2026-03-15T16:30:00'
	},
	{
		user_id: 7,
		email: 'daniel.silva@yahoo.com',
		password_hash: 'demo',
		phone: '0786677889',
		account_status: 'Suspended',
		created_at: '2026-04-08T11:15:00'
	},
	{
		user_id: 8,
		email: 'tharushi.w@gmail.com',
		password_hash: 'demo',
		phone: '0745566778',
		account_status: 'Pending',
		created_at: '2026-11-27T19:45:00'
	},
	{
		user_id: 9,
		email: 'ops@shopnest.lk',
		password_hash: 'demo',
		phone: '0112233445',
		account_status: 'Active',
		created_at: '2026-02-01T09:30:00'
	},
	{
		user_id: 10,
		email: 'it@lankafab.com',
		password_hash: 'demo',
		phone: '0114455667',
		account_status: 'Active',
		created_at: '2026-03-20T13:00:00'
	},
	{
		user_id: 11,
		email: 'ruwan.d@gmail.com',
		password_hash: 'demo',
		phone: '0776655443',
		account_status: 'Active',
		created_at: '2026-05-10T10:20:00'
	},
	{
		user_id: 12,
		email: 'data@ceylontel.lk',
		password_hash: 'demo',
		phone: '0117788990',
		account_status: 'Active',
		created_at: '2026-06-03T15:55:00'
	},
	{
		user_id: 13,
		email: 'hello@greenleaf.org',
		password_hash: 'demo',
		phone: '0812233445',
		account_status: 'Active',
		created_at: '2026-06-01T08:00:00'
	}
];

export const freelancers = [
	{
		freelancer_id: 3,
		full_name: 'Nimal Perera',
		bio: 'NLP engineer building chatbots and text pipelines with Hugging Face and spaCy.',
		hourly_rate: 35.0,
		experience_years: 5
	},
	{
		freelancer_id: 4,
		full_name: 'Ayesha Fernando',
		bio: 'Computer vision specialist. Object detection, OCR and visual inspection systems.',
		hourly_rate: 40.0,
		experience_years: 6
	},
	{
		freelancer_id: 5,
		full_name: 'Kasun Jayawardena',
		bio: 'Data scientist focused on forecasting and tabular ML for retail and telecom.',
		hourly_rate: 30.0,
		experience_years: 4
	},
	{
		freelancer_id: 6,
		full_name: 'Priya Raman',
		bio: 'Generative AI developer. LLM apps, RAG systems and prompt design.',
		hourly_rate: 45.0,
		experience_years: 7
	},
	{
		freelancer_id: 7,
		full_name: 'Daniel Silva',
		bio: 'Data engineer. Airflow, Spark and warehouse modelling.',
		hourly_rate: 28.0,
		experience_years: 3
	},
	{
		freelancer_id: 8,
		full_name: 'Tharushi Wickramasinghe',
		bio: 'Recent graduate working on text classification and sentiment analysis.',
		hourly_rate: 20.0,
		experience_years: 1
	}
];

export const clients = [
	{
		client_id: 9,
		client_type: 'Company',
		display_name: 'Shehan Abeysekara',
		organization_name: 'ShopNest',
		industry: 'E-commerce',
		country: 'Sri Lanka'
	},
	{
		client_id: 10,
		client_type: 'Company',
		display_name: 'Malini Gunasekara',
		organization_name: 'LankaFab Industries',
		industry: 'Manufacturing',
		country: 'Sri Lanka'
	},
	{
		client_id: 11,
		client_type: 'Individual',
		display_name: 'Ruwan Dissanayake',
		organization_name: null,
		industry: 'Retail',
		country: 'Sri Lanka'
	},
	{
		client_id: 12,
		client_type: 'Company',
		display_name: 'Anjali Mendis',
		organization_name: 'CeylonTel',
		industry: 'Telecommunications',
		country: 'Sri Lanka'
	},
	{
		client_id: 13,
		client_type: 'NGO',
		display_name: 'James Whitfield',
		organization_name: 'GreenLeaf Foundation',
		industry: 'Non-profit',
		country: 'United Kingdom'
	}
];

export const adminStaff = [
	{ staff_id: 1, full_name: 'Sanduni Herath', department: 'Operations', access_level: 'Admin' },
	{ staff_id: 2, full_name: 'Chamara Bandara', department: 'Management', access_level: 'Manager' }
];

export const aiCategories = [
	{
		category_id: 1,
		category_name: 'Machine Learning',
		description: 'Predictive models on structured data.'
	},
	{
		category_id: 2,
		category_name: 'NLP',
		description: 'Language understanding, chatbots and translation.'
	},
	{
		category_id: 3,
		category_name: 'Computer Vision',
		description: 'Image and video analysis, OCR and detection.'
	},
	{
		category_id: 4,
		category_name: 'Generative AI',
		description: 'LLM applications, content generation and RAG.'
	},
	{
		category_id: 5,
		category_name: 'Data Engineering',
		description: 'Pipelines and infrastructure that feed AI systems.'
	}
];

export const aiSkills = [
	{ skill_id: 1, category_id: 1, skill_name: 'Scikit-learn' },
	{ skill_id: 2, category_id: 1, skill_name: 'XGBoost' },
	{ skill_id: 3, category_id: 1, skill_name: 'Time Series Forecasting' },
	{ skill_id: 4, category_id: 1, skill_name: 'PyTorch' },
	{ skill_id: 5, category_id: 2, skill_name: 'spaCy' },
	{ skill_id: 6, category_id: 2, skill_name: 'Hugging Face Transformers' },
	{ skill_id: 7, category_id: 2, skill_name: 'Machine Translation' },
	{ skill_id: 8, category_id: 3, skill_name: 'OpenCV' },
	{ skill_id: 9, category_id: 3, skill_name: 'YOLO' },
	{ skill_id: 10, category_id: 3, skill_name: 'OCR' },
	{ skill_id: 11, category_id: 4, skill_name: 'Prompt Engineering' },
	{ skill_id: 12, category_id: 4, skill_name: 'LangChain' },
	{ skill_id: 13, category_id: 4, skill_name: 'Retrieval-Augmented Generation' },
	{ skill_id: 14, category_id: 5, skill_name: 'Apache Airflow' },
	{ skill_id: 15, category_id: 5, skill_name: 'SQL' },
	{ skill_id: 16, category_id: 5, skill_name: 'Apache Spark' }
];

export const aiServices = [
	{
		service_id: 1,
		freelancer_id: 3,
		category_id: 2,
		service_title: 'Custom NLP chatbot development',
		description: 'Intent detection and answer generation for support teams.',
		base_price: 1500.0,
		delivery_days: 14,
		is_active: true
	},
	{
		service_id: 2,
		freelancer_id: 4,
		category_id: 3,
		service_title: 'Object detection model training',
		description: 'YOLO models trained and tuned on your labelled images.',
		base_price: 3000.0,
		delivery_days: 30,
		is_active: true
	},
	{
		service_id: 3,
		freelancer_id: 5,
		category_id: 1,
		service_title: 'Demand forecasting model',
		description: 'Weekly or monthly forecasts with accuracy reports.',
		base_price: 1800.0,
		delivery_days: 21,
		is_active: true
	},
	{
		service_id: 4,
		freelancer_id: 6,
		category_id: 4,
		service_title: 'LLM content generation',
		description: 'Product copy and descriptions generated at scale.',
		base_price: 1200.0,
		delivery_days: 10,
		is_active: true
	},
	{
		service_id: 5,
		freelancer_id: 6,
		category_id: 4,
		service_title: 'RAG chatbot over your documents',
		description: 'Search and Q&A over PDFs, wikis and policies.',
		base_price: 3500.0,
		delivery_days: 30,
		is_active: true
	},
	{
		service_id: 6,
		freelancer_id: 7,
		category_id: 5,
		service_title: 'Airflow data pipeline setup',
		description: 'Scheduled ETL from your sources into a warehouse.',
		base_price: 1500.0,
		delivery_days: 14,
		is_active: false
	},
	{
		service_id: 7,
		freelancer_id: 8,
		category_id: 2,
		service_title: 'Sentiment analysis',
		description: 'Classify reviews and feedback by sentiment and topic.',
		base_price: 600.0,
		delivery_days: 7,
		is_active: true
	},
	{
		service_id: 8,
		freelancer_id: 4,
		category_id: 3,
		service_title: 'OCR document extraction',
		description: 'Pull structured fields from receipts, invoices and forms.',
		base_price: 1500.0,
		delivery_days: 20,
		is_active: true
	}
];

export const projects = [
	{
		project_id: 1,
		client_id: 9,
		category_id: 2,
		service_id: null,
		title: 'Customer support chatbot for online store',
		description:
			'Bot that answers order, delivery and return questions in English and Sinhala, with handover to a human agent.',
		budget_min: 1500.0,
		budget_max: 3000.0,
		deadline: '2027-01-31',
		project_status: 'Open',
		posted_at: '2026-11-20T10:15:00'
	},
	{
		project_id: 2,
		client_id: 10,
		category_id: 3,
		service_id: 2,
		title: 'Defect detection on production line images',
		description:
			'Detect stitching and fabric defects from line camera images. About 12,000 labelled images available.',
		budget_min: 4000.0,
		budget_max: 7000.0,
		deadline: '2027-02-28',
		project_status: 'In-Progress',
		posted_at: '2026-09-02T09:00:00'
	},
	{
		project_id: 3,
		client_id: 11,
		category_id: 1,
		service_id: 3,
		title: 'Sales demand forecasting model',
		description: 'Forecast weekly sales per product for three shops using two years of POS data.',
		budget_min: 2000.0,
		budget_max: 3500.0,
		deadline: '2026-10-15',
		project_status: 'Completed',
		posted_at: '2026-07-10T14:30:00'
	},
	{
		project_id: 4,
		client_id: 9,
		category_id: 4,
		service_id: 4,
		title: 'Product description generator with LLMs',
		description:
			'Generate SEO friendly descriptions for 4,000 catalogue items from their attributes.',
		budget_min: 1000.0,
		budget_max: 2000.0,
		deadline: '2026-11-30',
		project_status: 'Completed',
		posted_at: '2026-08-18T11:00:00'
	},
	{
		project_id: 5,
		client_id: 12,
		category_id: 1,
		service_id: null,
		title: 'Customer churn prediction',
		description:
			'Predict prepaid subscribers likely to churn next month and explain the main drivers.',
		budget_min: 2500.0,
		budget_max: 4000.0,
		deadline: '2027-01-15',
		project_status: 'In-Progress',
		posted_at: '2026-10-05T08:45:00'
	},
	{
		project_id: 6,
		client_id: 13,
		category_id: 2,
		service_id: null,
		title: 'Sinhala-English document translation pipeline',
		description:
			'Translate field reports from Sinhala to English, with a glossary for domain terms.',
		budget_min: 3000.0,
		budget_max: 5000.0,
		deadline: '2027-03-15',
		project_status: 'Open',
		posted_at: '2026-11-28T16:20:00'
	},
	{
		project_id: 7,
		client_id: 10,
		category_id: 5,
		service_id: null,
		title: 'ETL pipeline for factory sensor data',
		description: 'Load machine sensor readings into SQL Server every 15 minutes for dashboards.',
		budget_min: 1800.0,
		budget_max: 2800.0,
		deadline: '2027-01-10',
		project_status: 'Open',
		posted_at: '2026-11-25T13:10:00'
	},
	{
		project_id: 8,
		client_id: 11,
		category_id: 3,
		service_id: 8,
		title: 'Receipt OCR and expense extraction',
		description:
			'Read supplier receipts and extract date, vendor, items and totals into a spreadsheet.',
		budget_min: 1200.0,
		budget_max: 2200.0,
		deadline: '2026-12-20',
		project_status: 'In-Progress',
		posted_at: '2026-10-20T10:00:00'
	},
	{
		project_id: 9,
		client_id: 12,
		category_id: 4,
		service_id: null,
		title: 'RAG search over internal policy documents',
		description:
			'Staff assistant that answers HR and IT policy questions with links to the source document.',
		budget_min: 3500.0,
		budget_max: 6000.0,
		deadline: '2027-02-15',
		project_status: 'Open',
		posted_at: '2026-12-01T09:30:00'
	},
	{
		project_id: 10,
		client_id: 13,
		category_id: 1,
		service_id: null,
		title: 'Micro-loan risk scoring model',
		description: 'Score micro-loan applicants for a community lending programme.',
		budget_min: 3000.0,
		budget_max: 4500.0,
		deadline: '2026-09-30',
		project_status: 'Cancelled',
		posted_at: '2026-06-12T12:00:00'
	}
];

export const freelancerSkills = [
	{ freelancer_id: 3, skill_id: 5 },
	{ freelancer_id: 3, skill_id: 6 },
	{ freelancer_id: 3, skill_id: 7 },
	{ freelancer_id: 3, skill_id: 11 },
	{ freelancer_id: 4, skill_id: 4 },
	{ freelancer_id: 4, skill_id: 8 },
	{ freelancer_id: 4, skill_id: 9 },
	{ freelancer_id: 4, skill_id: 10 },
	{ freelancer_id: 5, skill_id: 1 },
	{ freelancer_id: 5, skill_id: 2 },
	{ freelancer_id: 5, skill_id: 3 },
	{ freelancer_id: 5, skill_id: 15 },
	{ freelancer_id: 6, skill_id: 6 },
	{ freelancer_id: 6, skill_id: 11 },
	{ freelancer_id: 6, skill_id: 12 },
	{ freelancer_id: 6, skill_id: 13 },
	{ freelancer_id: 7, skill_id: 14 },
	{ freelancer_id: 7, skill_id: 15 },
	{ freelancer_id: 7, skill_id: 16 },
	{ freelancer_id: 8, skill_id: 1 },
	{ freelancer_id: 8, skill_id: 5 }
];

export const projectRequirements = [
	{ project_id: 1, skill_id: 5 },
	{ project_id: 1, skill_id: 6 },
	{ project_id: 1, skill_id: 11 },
	{ project_id: 2, skill_id: 8 },
	{ project_id: 2, skill_id: 9 },
	{ project_id: 3, skill_id: 3 },
	{ project_id: 3, skill_id: 2 },
	{ project_id: 4, skill_id: 11 },
	{ project_id: 4, skill_id: 12 },
	{ project_id: 5, skill_id: 1 },
	{ project_id: 5, skill_id: 2 },
	{ project_id: 6, skill_id: 6 },
	{ project_id: 6, skill_id: 7 },
	{ project_id: 7, skill_id: 14 },
	{ project_id: 7, skill_id: 15 },
	{ project_id: 8, skill_id: 10 },
	{ project_id: 8, skill_id: 8 },
	{ project_id: 9, skill_id: 12 },
	{ project_id: 9, skill_id: 13 },
	{ project_id: 10, skill_id: 1 }
];

export const proposals = [
	{
		proposal_id: 1,
		project_id: 1,
		freelancer_id: 3,
		cover_letter:
			'I have built two bilingual support bots for retailers. I can deliver a working pilot in two weeks.',
		bid_amount: 2400.0,
		estimated_days: 14,
		submitted_at: '2026-11-21T09:12:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 2,
		project_id: 1,
		freelancer_id: 8,
		cover_letter:
			'Keen to work on this. I have done intent classification for my final year project.',
		bid_amount: 1600.0,
		estimated_days: 20,
		submitted_at: '2026-11-22T18:40:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 3,
		project_id: 1,
		freelancer_id: 6,
		cover_letter:
			'An LLM-based bot with retrieval over your FAQ and order API would handle this well.',
		bid_amount: 2900.0,
		estimated_days: 10,
		submitted_at: '2026-11-23T11:05:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 4,
		project_id: 2,
		freelancer_id: 4,
		cover_letter: 'I built a similar inspection system for a garment factory with 96% recall.',
		bid_amount: 6000.0,
		estimated_days: 120,
		submitted_at: '2026-09-05T10:30:00',
		proposal_status: 'Accepted'
	},
	{
		proposal_id: 5,
		project_id: 2,
		freelancer_id: 5,
		cover_letter: 'I can train a classification model on your images.',
		bid_amount: 5200.0,
		estimated_days: 140,
		submitted_at: '2026-09-07T15:00:00',
		proposal_status: 'Rejected'
	},
	{
		proposal_id: 6,
		project_id: 3,
		freelancer_id: 5,
		cover_letter: 'Forecasting retail sales is my main area. I will compare Prophet and XGBoost.',
		bid_amount: 3200.0,
		estimated_days: 60,
		submitted_at: '2026-07-12T08:20:00',
		proposal_status: 'Accepted'
	},
	{
		proposal_id: 7,
		project_id: 3,
		freelancer_id: 7,
		cover_letter: 'I can set up the data pipeline and a baseline model.',
		bid_amount: 2600.0,
		estimated_days: 75,
		submitted_at: '2026-07-14T13:45:00',
		proposal_status: 'Rejected'
	},
	{
		proposal_id: 8,
		project_id: 4,
		freelancer_id: 6,
		cover_letter: 'I have generated catalogue copy for 10k+ products. Sample outputs attached.',
		bid_amount: 1800.0,
		estimated_days: 30,
		submitted_at: '2026-08-20T10:00:00',
		proposal_status: 'Accepted'
	},
	{
		proposal_id: 9,
		project_id: 4,
		freelancer_id: 3,
		cover_letter: 'I can fine-tune a small model for your product style.',
		bid_amount: 1500.0,
		estimated_days: 35,
		submitted_at: '2026-08-21T09:30:00',
		proposal_status: 'Rejected'
	},
	{
		proposal_id: 10,
		project_id: 5,
		freelancer_id: 5,
		cover_letter: 'I worked on churn models for a regional ISP. Includes SHAP explanations.',
		bid_amount: 3600.0,
		estimated_days: 75,
		submitted_at: '2026-10-08T16:10:00',
		proposal_status: 'Accepted'
	},
	{
		proposal_id: 11,
		project_id: 6,
		freelancer_id: 3,
		cover_letter: 'I can fine-tune an NLLB model on your reports with a custom glossary.',
		bid_amount: 4200.0,
		estimated_days: 60,
		submitted_at: '2026-11-29T10:20:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 12,
		project_id: 6,
		freelancer_id: 8,
		cover_letter: 'I am a native Sinhala speaker and can also check output quality by hand.',
		bid_amount: 3100.0,
		estimated_days: 80,
		submitted_at: '2026-11-30T20:00:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 13,
		project_id: 7,
		freelancer_id: 7,
		cover_letter: 'Airflow plus incremental loads into SQL Server. Done this for two plants.',
		bid_amount: 2300.0,
		estimated_days: 30,
		submitted_at: '2026-11-26T09:00:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 14,
		project_id: 8,
		freelancer_id: 4,
		cover_letter: 'OCR plus layout parsing will work well for printed receipts.',
		bid_amount: 2000.0,
		estimated_days: 45,
		submitted_at: '2026-10-22T11:30:00',
		proposal_status: 'Accepted'
	},
	{
		proposal_id: 15,
		project_id: 8,
		freelancer_id: 6,
		cover_letter: 'A vision LLM can extract the fields directly without training.',
		bid_amount: 2100.0,
		estimated_days: 30,
		submitted_at: '2026-10-23T14:15:00',
		proposal_status: 'Rejected'
	},
	{
		proposal_id: 16,
		project_id: 9,
		freelancer_id: 6,
		cover_letter: 'RAG over policy documents is exactly what I build. Citations included.',
		bid_amount: 5500.0,
		estimated_days: 45,
		submitted_at: '2026-12-02T08:50:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 17,
		project_id: 9,
		freelancer_id: 3,
		cover_letter: 'I can build this with LangChain and an Azure-hosted model.',
		bid_amount: 4800.0,
		estimated_days: 50,
		submitted_at: '2026-12-03T12:25:00',
		proposal_status: 'Pending'
	},
	{
		proposal_id: 18,
		project_id: 10,
		freelancer_id: 5,
		cover_letter: 'Logistic regression scorecard with fairness checks.',
		bid_amount: 3900.0,
		estimated_days: 60,
		submitted_at: '2026-06-15T10:00:00',
		proposal_status: 'Rejected'
	}
];

export const assignments = [
	{
		assignment_id: 1,
		proposal_id: 4,
		project_id: 2,
		freelancer_id: 4,
		start_date: '2026-09-20',
		end_date: '2027-02-28',
		agreed_amount: 6000.0,
		assignment_status: 'In-Progress'
	},
	{
		assignment_id: 2,
		proposal_id: 6,
		project_id: 3,
		freelancer_id: 5,
		start_date: '2026-07-25',
		end_date: '2026-10-12',
		agreed_amount: 3200.0,
		assignment_status: 'Completed'
	},
	{
		assignment_id: 3,
		proposal_id: 8,
		project_id: 4,
		freelancer_id: 6,
		start_date: '2026-08-28',
		end_date: '2026-11-25',
		agreed_amount: 1800.0,
		assignment_status: 'Completed'
	},
	{
		assignment_id: 4,
		proposal_id: 10,
		project_id: 5,
		freelancer_id: 5,
		start_date: '2026-10-18',
		end_date: '2027-01-15',
		agreed_amount: 3600.0,
		assignment_status: 'In-Progress'
	},
	{
		assignment_id: 5,
		proposal_id: 14,
		project_id: 8,
		freelancer_id: 4,
		start_date: '2026-10-30',
		end_date: '2026-12-20',
		agreed_amount: 2000.0,
		assignment_status: 'In-Progress'
	}
];

export const payments = [
	{
		payment_id: 1,
		assignment_id: 1,
		amount: 2000.0,
		platform_fee: 200.0,
		payment_method: 'Card',
		payment_status: 'Completed',
		transaction_date: '2026-10-01T10:00:00'
	},
	{
		payment_id: 2,
		assignment_id: 1,
		amount: 2000.0,
		platform_fee: 200.0,
		payment_method: 'Card',
		payment_status: 'Pending',
		transaction_date: '2026-12-02T15:30:00'
	},
	{
		payment_id: 3,
		assignment_id: 2,
		amount: 1600.0,
		platform_fee: 160.0,
		payment_method: 'Bank Transfer',
		payment_status: 'Completed',
		transaction_date: '2026-08-30T09:15:00'
	},
	{
		payment_id: 4,
		assignment_id: 2,
		amount: 1600.0,
		platform_fee: 160.0,
		payment_method: 'Bank Transfer',
		payment_status: 'Completed',
		transaction_date: '2026-10-14T11:40:00'
	},
	{
		payment_id: 5,
		assignment_id: 3,
		amount: 1800.0,
		platform_fee: 180.0,
		payment_method: 'PayPal',
		payment_status: 'Completed',
		transaction_date: '2026-11-27T17:05:00'
	},
	{
		payment_id: 6,
		assignment_id: 4,
		amount: 1200.0,
		platform_fee: 120.0,
		payment_method: 'Card',
		payment_status: 'Completed',
		transaction_date: '2026-11-01T08:30:00'
	},
	{
		payment_id: 7,
		assignment_id: 5,
		amount: 1000.0,
		platform_fee: 100.0,
		payment_method: 'Card',
		payment_status: 'On Hold',
		transaction_date: '2026-11-15T14:00:00'
	}
];

export const reviews = [
	{
		review_id: 1,
		assignment_id: 2,
		reviewer_id: 11,
		reviewee_id: 5,
		rating: 5,
		comment: 'Forecasts were accurate and the handover notes were clear.',
		review_date: '2026-10-16T10:00:00'
	},
	{
		review_id: 2,
		assignment_id: 3,
		reviewer_id: 9,
		reviewee_id: 6,
		rating: 4,
		comment: 'Good quality descriptions, a few needed manual edits.',
		review_date: '2026-11-28T09:20:00'
	}
];

export const disputes = [
	{
		dispute_id: 1,
		assignment_id: 5,
		raised_by_user_id: 11,
		handled_by_staff_id: 1,
		reason: 'Extraction accuracy on scanned receipts is well below what was agreed.',
		dispute_status: 'Open',
		created_at: '2026-11-16T09:45:00',
		resolved_at: null
	},
	{
		dispute_id: 2,
		assignment_id: 1,
		raised_by_user_id: 4,
		handled_by_staff_id: 1,
		reason: 'First milestone payment was delayed by more than two weeks.',
		dispute_status: 'Resolved',
		created_at: '2026-09-25T13:00:00',
		resolved_at: '2026-10-01T10:30:00'
	}
];
