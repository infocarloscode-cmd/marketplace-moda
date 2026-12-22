// src/lib/supabase.js
//
// Cliente de Supabase. Si no hay variables de entorno configuradas la app
// funciona en "modo demo" con datos de ejemplo guardados en el navegador.

import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const MODO_DEMO = !supabase;
