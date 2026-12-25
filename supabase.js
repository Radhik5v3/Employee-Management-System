import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://xcdvotlihmityhwdpgwr.supabase.co';

const SUPABASE_KEY = 'sb_publishable_xv7JPBFBNUKl_iZjc2MCIw_HZ_gFJi0';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);