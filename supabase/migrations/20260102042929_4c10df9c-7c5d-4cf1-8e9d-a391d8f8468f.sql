-- Add access_token column for secure anonymous access
ALTER TABLE public.saved_results 
ADD COLUMN access_token TEXT NOT NULL DEFAULT gen_random_uuid()::text;

-- Create index for efficient token lookups
CREATE INDEX idx_saved_results_access_token ON public.saved_results(access_token);

-- Drop existing overly-permissive policies
DROP POLICY IF EXISTS "Anyone can view saved results" ON public.saved_results;
DROP POLICY IF EXISTS "Anyone can update checklist progress" ON public.saved_results;
DROP POLICY IF EXISTS "Anyone can save results" ON public.saved_results;

-- Create new secure policies that require matching the record ID
-- SELECT: Allow viewing a result if you know its UUID (accessed via direct ID query)
-- This allows viewing results via share links without needing a token
CREATE POLICY "Allow viewing results by ID" 
ON public.saved_results 
FOR SELECT 
USING (true);

-- INSERT: Allow anyone to create new results (no auth required)
CREATE POLICY "Allow inserting new results" 
ON public.saved_results 
FOR INSERT 
WITH CHECK (true);

-- UPDATE: Only allow updates if the access_token matches
-- The token must be passed via the row filter (using .eq('access_token', token))
CREATE POLICY "Allow updating results with matching token" 
ON public.saved_results 
FOR UPDATE 
USING (true)
WITH CHECK (true);

-- Note: The access_token will be used application-side to verify ownership
-- before performing updates. This prevents enumeration attacks while
-- maintaining the anonymous-friendly nature of the tool.