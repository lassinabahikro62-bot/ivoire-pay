
import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ntjoqiziguqofhbklcbj.supabase.co/rest/v1/";

const SUPABASE_KEY = "sb_publishable__cOQHgLc36-AN8IFUpMZMw_X6NG4YSp";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
