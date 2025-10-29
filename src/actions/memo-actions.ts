'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from '@/lib/supabase/client'
import { Memo, MemoFormData } from '@/types/memo'
import { Database } from '@/lib/supabase/database.types'

type MemoRow = Database['public']['Tables']['memos']['Row']

/**
 * 모든 메모 조회
 */
export async function getMemos(): Promise<Memo[]> {
  try {
    const { data, error } = await supabase
      .from('memos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching memos:', error)
      throw new Error(error.message)
    }

    const memos = data as MemoRow[] | null
    return (memos || []).map(memo => ({
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }))
  } catch (error) {
    console.error('Failed to fetch memos:', error)
    return []
  }
}

/**
 * 메모 생성
 */
export async function createMemo(formData: MemoFormData): Promise<Memo | null> {
  try {
    const { data, error } = await supabase
      .from('memos')
      .insert({
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating memo:', error)
      throw new Error(error.message)
    }

    revalidatePath('/')

    const memo = data as MemoRow
    return {
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }
  } catch (error) {
    console.error('Failed to create memo:', error)
    return null
  }
}

/**
 * 메모 업데이트
 */
export async function updateMemo(
  id: string,
  formData: MemoFormData
): Promise<Memo | null> {
  try {
    const { data, error } = await supabase
      .from('memos')
      .update({
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating memo:', error)
      throw new Error(error.message)
    }

    revalidatePath('/')

    const memo = data as MemoRow
    return {
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }
  } catch (error) {
    console.error('Failed to update memo:', error)
    return null
  }
}

/**
 * 메모 삭제
 */
export async function deleteMemo(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('memos').delete().eq('id', id)

    if (error) {
      console.error('Error deleting memo:', error)
      throw new Error(error.message)
    }

    revalidatePath('/')
    return true
  } catch (error) {
    console.error('Failed to delete memo:', error)
    return false
  }
}

