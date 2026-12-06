DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'accounts_auth_id_unique'
      AND conrelid = 'accounts'::regclass
  ) THEN
    ALTER TABLE "accounts" ADD CONSTRAINT "accounts_auth_id_unique" UNIQUE("auth_id");
  END IF;
END $$;
