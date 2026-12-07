-- Initial schema for FOUND. Campus Lost & Found
-- Run this in Supabase SQL Editor or via supabase db push

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Items table
CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('lost', 'found')),
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('phone', 'id', 'bottle', 'airpods', 'keys', 'calculator', 'bag', 'other')),
    color TEXT NOT NULL,
    location TEXT NOT NULL,
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    photo_url TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'pending', 'reunited', 'archived')),
    secret_hint TEXT NOT NULL,
    reporter_tag TEXT NOT NULL DEFAULT 'student' CHECK (reporter_tag IN ('verified-finder', 'student')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_items_type ON items(type);
CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
CREATE INDEX IF NOT EXISTS idx_items_status ON items(status);
CREATE INDEX IF NOT EXISTS idx_items_date_desc ON items(date DESC);
CREATE INDEX IF NOT EXISTS idx_items_type_category_status ON items(type, category, status);

-- Row Level Security (RLS) - enable public read, authenticated write for now
ALTER TABLE items ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read items
CREATE POLICY "Public read access" ON items
    FOR SELECT USING (true);

-- Allow anyone to insert items (reporting lost/found)
CREATE POLICY "Public insert access" ON items
    FOR INSERT WITH CHECK (true);

-- Allow anyone to update status (claim/confirm reunion)
CREATE POLICY "Public update status" ON items
    FOR UPDATE USING (true)
    WITH CHECK (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_items_updated_at ON items;
CREATE TRIGGER update_items_updated_at
    BEFORE UPDATE ON items
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();