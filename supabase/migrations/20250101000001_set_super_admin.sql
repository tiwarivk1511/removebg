-- Set Super Admin role for hyperlogicsinfotech@gmail.com

UPDATE auth.users
SET
    raw_app_meta_data = jsonb_set(
        COALESCE(raw_app_meta_data, '{}'::jsonb),
        '{role}',
        '"super_admin"'
    ),
    raw_user_meta_data = jsonb_set(
        COALESCE(raw_user_meta_data, '{}'::jsonb),
        '{role}',
        '"super_admin"'
    )
WHERE id = '34d6aa40-5069-4293-821f-76c2a44754ef'
   OR email = 'hyperlogicsinfotech@gmail.com';
