-- Create table for persisting evaluation results with shareable UUIDs
CREATE TABLE public.saved_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  intake_data JSONB NOT NULL,
  evaluation_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + interval '90 days')
);

-- Create index for faster lookups
CREATE INDEX idx_saved_results_created_at ON public.saved_results(created_at DESC);

-- Enable RLS
ALTER TABLE public.saved_results ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read results by UUID (public shareable links)
CREATE POLICY "Anyone can view saved results" 
ON public.saved_results 
FOR SELECT 
USING (true);

-- Allow anyone to insert results (no auth required for anonymous form submissions)
CREATE POLICY "Anyone can save results" 
ON public.saved_results 
FOR INSERT 
WITH CHECK (true);

-- Add comment explaining the table
COMMENT ON TABLE public.saved_results IS 'Stores evaluation results with shareable UUIDs. Results expire after 90 days.';