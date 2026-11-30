CREATE TABLE admin_users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE site_settings (
    id INTEGER PRIMARY KEY,
    owner_name VARCHAR(120) NOT NULL,
    birthday DATE NOT NULL,
    chapter_number INTEGER NOT NULL,
    chapter_span VARCHAR(40) NOT NULL,
    tagline VARCHAR(300) NOT NULL,
    alt_tagline VARCHAR(400),
    instagram_url VARCHAR(500),
    annotation_date VARCHAR(80),
    hero_support VARCHAR(4000),
    hero_second VARCHAR(4000),
    welcome_title VARCHAR(4000),
    welcome_body VARCHAR(4000),
    surprise_heading VARCHAR(4000),
    surprise_body VARCHAR(4000),
    surprise_signoff VARCHAR(4000),
    letter_unlock_date DATE,
    updated_at TIMESTAMPTZ
);

CREATE TABLE about_profile (
    id INTEGER PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    age_label VARCHAR(80),
    profession VARCHAR(240),
    personality VARCHAR(4000),
    dreams VARCHAR(4000),
    priorities VARCHAR(4000),
    story VARCHAR(4000),
    interests VARCHAR(4000)
);

CREATE TABLE facts (
    id BIGSERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    body VARCHAR(4000) NOT NULL
);

CREATE TABLE vision_cards (
    id BIGSERIAL PRIMARY KEY,
    category VARCHAR(80) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(4000),
    image_url VARCHAR(1000),
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE goals (
    id BIGSERIAL PRIMARY KEY,
    category VARCHAR(80) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(4000),
    target_date DATE,
    progress INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(40) NOT NULL,
    image_url VARCHAR(1000),
    is_public BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT goals_status_chk CHECK (status IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD')),
    CONSTRAINT goals_progress_chk CHECK (progress BETWEEN 0 AND 100)
);

CREATE TABLE wishlist_items (
    id BIGSERIAL PRIMARY KEY,
    category VARCHAR(80) NOT NULL,
    name VARCHAR(200) NOT NULL,
    description VARCHAR(4000),
    price_amount INTEGER,
    currency VARCHAR(8) NOT NULL DEFAULT 'INR',
    purchase_url VARCHAR(800),
    priority VARCHAR(40) NOT NULL,
    status VARCHAR(40) NOT NULL,
    image_url VARCHAR(1000),
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT wishlist_status_chk CHECK (status IN ('DREAMING', 'ON_WISHLIST', 'RECEIVED', 'PURCHASED')),
    CONSTRAINT wishlist_priority_chk CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH'))
);

CREATE TABLE wishlist_reservations (
    id BIGSERIAL PRIMARY KEY,
    item_id BIGINT NOT NULL UNIQUE REFERENCES wishlist_items (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE bucket_items (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(240) NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_on DATE,
    note VARCHAR(4000),
    image_url VARCHAR(1000),
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE now_cards (
    id BIGSERIAL PRIMARY KEY,
    section_key VARCHAR(40) NOT NULL UNIQUE,
    label VARCHAR(80) NOT NULL,
    title VARCHAR(200),
    body VARCHAR(4000),
    updated_on DATE
);

CREATE TABLE experiments (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    why VARCHAR(4000),
    research_notes VARCHAR(4000),
    investment_note VARCHAR(4000),
    investment_amount INTEGER,
    stage VARCHAR(40) NOT NULL,
    lessons VARCHAR(4000),
    revenue_amount INTEGER,
    next_steps VARCHAR(4000),
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT experiment_stage_chk CHECK (stage IN ('IDEA', 'RESEARCHING', 'PLANNING', 'BUILDING', 'LAUNCHED', 'PAUSED'))
);

CREATE TABLE journal_entries (
    id BIGSERIAL PRIMARY KEY,
    entry_date DATE NOT NULL,
    title VARCHAR(200) NOT NULL,
    image_url VARCHAR(1000),
    what_happened VARCHAR(4000),
    what_learned VARCHAR(4000),
    what_made_happy VARCHAR(4000),
    thoughts VARCHAR(4000),
    published BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE lessons (
    id BIGSERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    body VARCHAR(4000) NOT NULL
);

CREATE TABLE future_letter (
    id INTEGER PRIMARY KEY,
    dreaming VARCHAR(4000),
    afraid VARCHAR(4000),
    accomplish VARCHAR(4000),
    become_person VARCHAR(4000),
    hope_life VARCHAR(4000),
    remember VARCHAR(4000),
    closing VARCHAR(4000),
    release_on_date BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ
);

CREATE TABLE photos (
    id BIGSERIAL PRIMARY KEY,
    image_url VARCHAR(1000) NOT NULL,
    caption VARCHAR(300),
    year INTEGER,
    month INTEGER,
    category VARCHAR(40) NOT NULL,
    taken_on DATE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT photo_category_chk CHECK (category IN ('FAMILY', 'FRIENDS', 'TRAVEL', 'CELEBRATIONS', 'EVERYDAY', 'ADVENTURES', 'MILESTONES'))
);

CREATE TABLE guestbook_messages (
    id BIGSERIAL PRIMARY KEY,
    author_name VARCHAR(80),
    kind VARCHAR(40) NOT NULL,
    message VARCHAR(4000) NOT NULL,
    status VARCHAR(40) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT guestbook_kind_chk CHECK (kind IN ('BIRTHDAY', 'MEMORY', 'ADVICE')),
    CONSTRAINT guestbook_status_chk CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED'))
);

CREATE TABLE chapters (
    id BIGSERIAL PRIMARY KEY,
    number INTEGER NOT NULL,
    title VARCHAR(160) NOT NULL,
    span_label VARCHAR(40),
    summary VARCHAR(4000),
    status VARCHAR(40) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT chapter_status_chk CHECK (status IN ('ACTIVE', 'UPCOMING', 'ARCHIVED'))
);

CREATE TABLE life_metrics (
    id BIGSERIAL PRIMARY KEY,
    metric_key VARCHAR(40) NOT NULL UNIQUE,
    label VARCHAR(80) NOT NULL,
    target_value INTEGER,
    progress_value INTEGER NOT NULL DEFAULT 0,
    unlimited BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX idx_goals_category ON goals (category);
CREATE INDEX idx_photos_filter ON photos (year, month, category);
CREATE INDEX idx_guestbook_status ON guestbook_messages (status);
CREATE INDEX idx_journal_date ON journal_entries (entry_date);
