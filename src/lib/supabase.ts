// Supabase 클라이언트 설정 파일
// 나중에 환경 변수를 설정하여 사용하세요

import { createClient } from '@supabase/supabase-js'

// 환경 변수에서 Supabase URL과 anon key를 가져옵니다
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Supabase 클라이언트 생성
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

