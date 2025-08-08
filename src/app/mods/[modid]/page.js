import { getClasses, getTodos } from '../actions'; // This is the correct path
import ClassForm from '@/components/ClassForm';
import { TodoListWithGlobalState } from '@/components/TodoList';

// ... (rest of the code)

export default async function ModDetailPage({ params }) {
  const { modId } = params;
  const classes = await getClasses(modId);
  const todos = await getTodos(modId);
  const class1 = classes.find(c => c.class_number === 1);
  const class2 = classes.find(c => c.class_number === 2);
  const class3 = classes.find(c => c.class_number === 3);

  return (
    <div>
      <h1>Mod {modId} - Classes and To-Dos</h1>
      <p>Here you can manage your classes and create todo lists for Mod {modId}.</p>

      <h2>Your Classes</h2>
      <ClassForm modId={modId} classNumber={1} initialClassName={class1?.class_name} />
      <ClassForm modId={modId} classNumber={2} initialClassName={class2?.class_name} />
      <ClassForm modId={modId} classNumber={3} initialClassName={class3?.class_name} />

      <h2>To-Do Lists</h2>
      <h3>Class 1 To-Dos</h3>
      <TodoListWithGlobalState
        modId={modId}
        className={class1?.class_name || 'Class 1'}
        todos={todos.filter(t => t.class_name === (class1?.class_name || 'Class 1'))}
      />

      <h3>Class 2 To-Dos</h3>
      <TodoListWithGlobalState
        modId={modId}
        className={class2?.class_name || 'Class 2'}
        todos={todos.filter(t => t.class_name === (class2?.class_name || 'Class 2'))}
      />

      <h3>Class 3 To-Dos</h3>
      <TodoListWithGlobalState
        modId={modId}
        className={class3?.class_name || 'Class 3'}
        todos={todos.filter(t => t.class_name === (class3?.class_name || 'Class 3'))}
      />
    </div>
  );
}