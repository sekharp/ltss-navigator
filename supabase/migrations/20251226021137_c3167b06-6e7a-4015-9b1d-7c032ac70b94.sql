-- Add checklist_progress column to saved_results
ALTER TABLE public.saved_results 
ADD COLUMN IF NOT EXISTS checklist_progress jsonb DEFAULT '{}'::jsonb;

-- Update RLS to allow updating checklist_progress
CREATE POLICY "Anyone can update checklist progress"
ON public.saved_results
FOR UPDATE
USING (true)
WITH CHECK (true);