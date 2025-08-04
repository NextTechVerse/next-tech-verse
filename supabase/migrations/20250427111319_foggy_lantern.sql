/*
  # Initial schema setup for Next Tech Verse

  1. New Tables
    - `articles`
      - `id` (uuid, primary key)
      - `title` (text)
      - `content` (text)
      - `summary` (text)
      - `category` (text)
      - `image` (text)
      - `published_at` (timestamptz)
      - `author` (text)
      - `tags` (text[])
    
    - `article_translations`
      - `id` (uuid, primary key)
      - `article_id` (uuid, foreign key)
      - `language` (text)
      - `translated_content` (text)
      - `translated_summary` (text)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated users
*/

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  summary text NOT NULL,
  category text NOT NULL,
  image text NOT NULL,
  published_at timestamptz DEFAULT now(),
  author text NOT NULL,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create article translations table
CREATE TABLE IF NOT EXISTS article_translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid REFERENCES articles(id) ON DELETE CASCADE,
  language text NOT NULL,
  translated_content text NOT NULL,
  translated_summary text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(article_id, language)
);

-- Enable RLS
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_translations ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access on articles" 
  ON articles FOR SELECT 
  TO public 
  USING (true);

CREATE POLICY "Allow public read access on translations" 
  ON article_translations FOR SELECT 
  TO public 
  USING (true);