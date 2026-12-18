-- Restore the pre-PR #4 requirement for a mobile number.
ALTER TABLE public.advertising_enquiries ALTER COLUMN phone SET NOT NULL;
ALTER TABLE public.advertising_enquiries DROP CONSTRAINT IF EXISTS advertising_enquiries_phone_check;
ALTER TABLE public.advertising_enquiries ADD CONSTRAINT advertising_enquiries_phone_check CHECK (char_length(phone) BETWEEN 3 AND 32);
