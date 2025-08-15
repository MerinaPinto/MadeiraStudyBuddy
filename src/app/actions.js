'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';

export async function getClasses(modId) {
  const { data: classes, error } = await supabase
    .from('classes')
    .select('*')
    .eq('mod_id', modId);
  if (error) {
    console.error('Error fetching classes:', error);
  }
  return classes;
}

export async function createClass(modId, classNumber, className) {
  const { data, error } = await supabase.from('classes').insert({ mod_id: modId, class_number: classNumber, class_name: className });
  if (error) {
    console.error("Supabase Error saving class:", error);
  }
  revalidatePath(`/mods/${modId}`);
}

export async function getTodos() {
  const { data: todos, error } = await supabase.from('todos').select('*');
  if (error) {
    console.error('Error fetching todos:', error);
  }
  return todos;
}

export async function createTodo(modId, className, text) {
  const { data, error } = await supabase.from('todos').insert({ mod_id: modId, class_name: className, text });
  if (error) {
    console.error("Supabase Error saving todo:", error);
  }
  revalidatePath(`/mods/${modId}`);
  revalidatePath('/');
}

export async function updateTodoScheduledTime(todoId, scheduledTime) {
  const { data, error } = await supabase.from('todos').update({ scheduled_time: scheduledTime }).eq('id', todoId);
  if (error) {
    console.error("Supabase Error updating todo:", error);
  }
  revalidatePath('/');
}
