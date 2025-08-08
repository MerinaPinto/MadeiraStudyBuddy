import { getTodos } from './actions';
import HomePageContent from './HomePageContent';

export const revalidate = 0; // Ensures data is always fresh

export default async function HomePage() {
  const todos = await getTodos();

  return <HomePageContent allTodos={todos} />;
}