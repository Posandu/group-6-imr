USE AI_FREELANCER_PLATFORM;

CREATE TABLE [User] (
	user_id INT IDENTITY(1,1) PRIMARY KEY,
	email VARCHAR(255) NOT NULL UNIQUE,
	password_hash VARCHAR(255) NOT NULL,
	phone VARCHAR(10),
	account_status VARCHAR(20) NOT NULL,
	created_at DATETIME NOT NULL DEFAULT SYSDATETIME()
	);

CREATE TABLE Freelancer (
	freelancer_id INT PRIMARY KEY,
	full_name VARCHAR(100) NOT NULL,
	bio VARCHAR(1000),
	hourly_rate DECIMAL(10,2),
	experience_years INT,

	FOREIGN KEY (freelancer_id) REFERENCES [User](user_id)
	);

CREATE TABLE Client (
	client_id INT PRIMARY KEY,
	client_type VARCHAR(30) NOT NULL,
	display_name VARCHAR(100) NOT NULL,
	organization_name VARCHAR(150),
	industry VARCHAR(100),
	country VARCHAR(100),

	FOREIGN KEY (client_id) REFERENCES [User](user_id)
	);

CREATE TABLE Admin_Staff (
	staff_id INT PRIMARY KEY,
	full_name VARCHAR(100) NOT NULL,
	department VARCHAR(100) NOT NULL,
	access_level VARCHAR(30) NOT NULL,

	FOREIGN KEY (staff_id) REFERENCES [User](user_id)
	);



CREATE TABLE AI_Category (
	category_id INT IDENTITY(1,1) PRIMARY KEY,
	category_name VARCHAR(50) NOT NULL UNIQUE,
	description VARCHAR(500)
	);

CREATE TABLE AI_Skill(
	skill_id INT IDENTITY(1,1) PRIMARY KEY,
	category_id INT NOT NULL,
	skill_name VARCHAR(100) NOT NULL UNIQUE,

	FOREIGN KEY (category_id) REFERENCES AI_Category(category_id)
	);

CREATE TABLE AI_Service (
	service_id INT IDENTITY(1,1) PRIMARY KEY,
	freelancer_id INT NOT NULL,
	category_id INT NOT NULL,
	service_title VARCHAR(100) NOT NULL,
	description VARCHAR(1000),
	base_price DECIMAL(10,2),
	delivery_days INT,
	is_active BIT DEFAULT 1,

	FOREIGN KEY (freelancer_id) REFERENCES Freelancer(freelancer_id),
	FOREIGN KEY (category_id) REFERENCES AI_Category(category_id)
	);


CREATE TABLE Project (
	project_id INT IDENTITY(1,1) PRIMARY KEY,
	client_id INT NOT NULL,
	category_id INT NOT NULL,
	service_id INT NULL,
	title VARCHAR(75) NOT NULL,
	description VARCHAR(2000),
	budget_min DECIMAL(10,2),
	budget_max DECIMAL(10,2),
	deadline DATE,
	project_status VARCHAR(20) DEFAULT 'Open',
	posted_at DATETIME DEFAULT GETDATE(),

	FOREIGN KEY (client_id) REFERENCES Client(client_id),
	FOREIGN KEY (category_id) REFERENCES AI_Category(category_id),
	FOREIGN KEY (service_id) REFERENCES AI_Service(service_id)
	);


--Junction Tables
CREATE TABLE Freelancer_Skill (
	freelancer_id INT NOT NULL,
	skill_id INT NOT NULL,
	
	PRIMARY KEY(freelancer_id, skill_id),
	FOREIGN KEY (freelancer_id) REFERENCES Freelancer(freelancer_id),
	FOREIGN KEY (skill_id) REFERENCES AI_Skill(skill_id)
	);

CREATE TABLE Project_Requirement (
	project_id INT NOT NULL,
	skill_id INT NOT NULL,

	PRIMARY KEY(project_id, skill_id),
	FOREIGN KEY(project_id) REFERENCES Project(project_id),
	FOREIGN KEY(skill_id) REFERENCES AI_Skill(skill_id)
	);


CREATE TABLE Proposal (
	proposal_id INT IDENTITY(1,1) PRIMARY KEY,
	project_id INT NOT NULL,
	freelancer_id INT NOT NULL,
	cover_letter VARCHAR(1500),
	bid_amount DECIMAL(10,2),
	estimated_days INT,
	submitted_at DATETIME DEFAULT GETDATE(),
	proposal_status VARCHAR(20) DEFAULT 'Pending',

	FOREIGN KEY(project_id) REFERENCES Project(project_id),
	FOREIGN KEY(freelancer_id) REFERENCES Freelancer(freelancer_id)
	);


CREATE TABLE Assignment (
	assignment_id INT IDENTITY(1,1) PRIMARY KEY,
	proposal_id INT NOT NULL UNIQUE,
	project_id INT NOT NULL UNIQUE,
	freelancer_id INT NOT NULL,
	start_date DATE,
	end_date DATE,
	agreed_amount DECIMAL(10,2),
	assignment_status VARCHAR(20) DEFAULT 'In-Progress',

	FOREIGN KEY (proposal_id) REFERENCES Proposal(proposal_id),
	FOREIGN KEY (project_id) REFERENCES Project(project_id),
	FOREIGN KEY (freelancer_id) REFERENCES Freelancer(freelancer_id)
	);

CREATE TABLE Payment (
	payment_id INT IDENTITY(1,1) PRIMARY KEY,
	assignment_id INT NOT NULL,
	amount DECIMAL(10,2),
	platform_fee DECIMAL(10,2),
	payment_method VARCHAR(20) NOT NULL,
	payment_status VARCHAR(20) NOT NULL,
	transaction_date DATETIME,

	FOREIGN KEY (assignment_id) REFERENCES Assignment(assignment_id)
	);

CREATE TABLE Review (
	review_id INT IDENTITY(1,1) PRIMARY KEY,
	assignment_id INT NOT NULL UNIQUE,
	reviewer_id INT NOT NULL UNIQUE,
	reviewee_id INT NOT NULL,
	rating INT,
	comment VARCHAR(1000),
	review_date DATETIME DEFAULT GETDATE(),

	FOREIGN KEY (assignment_id) REFERENCES Assignment(assignment_id),
	FOREIGN KEY (reviewer_id) REFERENCES [User](user_id),
	FOREIGN KEY (revieweE_id) REFERENCES [User](user_id)
	);

CREATE TABLE Dispute (
	dispute_id INT IDENTITY(1,1) PRIMARY KEY,
	assignment_id INT NOT NULL,
	raised_by_user_id INT NOT NULL,
	handled_by_staff_id INT NOT NULL,
	reason VARCHAR(1000) NOT NULL,
	dispute_status VARCHAR(20) DEFAULT 'Open',
	created_at DATETIME DEFAULT GETDATE(),
	resolved_at DATETIME,

	FOREIGN KEY (assignment_id) REFERENCES Assignment(assignment_id),
	FOREIGN KEY (raised_by_user_id) REFERENCES [User](user_id),
	FOREIGN KEY (handled_by_staff_id) REFERENCES Admin_Staff(staff_id)
	);