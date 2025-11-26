-- Enable pgvector extension for vector similarity search
CREATE EXTENSION IF NOT EXISTS vector;

-- Ideas table with vector embeddings
CREATE TABLE ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  embedding vector(1536), -- OpenAI embedding dimension
  emotion TEXT,
  tags TEXT[],
  parent_id UUID REFERENCES ideas(id) ON DELETE SET NULL,
  related_ideas UUID[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for vector similarity search
CREATE INDEX ON ideas USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Create index for parent_id lookups
CREATE INDEX idx_ideas_parent_id ON ideas(parent_id);

-- Trends table
CREATE TABLE trends (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL DEFAULT 'tiktok',
  url TEXT,
  title TEXT NOT NULL,
  description TEXT,
  audio_name TEXT,
  views BIGINT DEFAULT 0,
  likes BIGINT DEFAULT 0,
  engagement_rate DECIMAL(5,2),
  effects TEXT[],
  transitions TEXT[],
  timing_breakdown JSONB,
  emotion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for trend searches
CREATE INDEX idx_trends_emotion ON trends(emotion);
CREATE INDEX idx_trends_platform ON trends(platform);

-- Edit blueprints table
CREATE TABLE edit_blueprints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idea_id UUID REFERENCES ideas(id) ON DELETE SET NULL,
  trend_id UUID REFERENCES trends(id) ON DELETE SET NULL,
  subject TEXT NOT NULL,
  audio TEXT NOT NULL,
  emotion TEXT NOT NULL,
  intro JSONB NOT NULL,
  main_sequence JSONB NOT NULL,
  outro JSONB NOT NULL,
  color_grading TEXT,
  overall_vibe TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for blueprint searches
CREATE INDEX idx_blueprints_idea_id ON edit_blueprints(idea_id);
CREATE INDEX idx_blueprints_trend_id ON edit_blueprints(trend_id);
CREATE INDEX idx_blueprints_emotion ON edit_blueprints(emotion);

-- Function to find similar ideas using cosine similarity
CREATE OR REPLACE FUNCTION match_ideas(
  query_embedding vector(1536),
  match_threshold FLOAT DEFAULT 0.8,
  match_count INT DEFAULT 10
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  emotion TEXT,
  tags TEXT[],
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    ideas.id,
    ideas.content,
    ideas.emotion,
    ideas.tags,
    1 - (ideas.embedding <=> query_embedding) AS similarity
  FROM ideas
  WHERE 1 - (ideas.embedding <=> query_embedding) > match_threshold
  ORDER BY similarity DESC
  LIMIT match_count;
END;
$$;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER update_ideas_updated_at
  BEFORE UPDATE ON ideas
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Comments for documentation
COMMENT ON TABLE ideas IS 'Stores creative ideas with vector embeddings for semantic search';
COMMENT ON TABLE trends IS 'Stores analyzed viral trends from TikTok/Instagram';
COMMENT ON TABLE edit_blueprints IS 'Stores generated edit blueprints with detailed instructions';
COMMENT ON FUNCTION match_ideas IS 'Finds similar ideas using cosine similarity on embeddings';

