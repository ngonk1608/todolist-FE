import React from 'react';
import logo from './logo.svg';
import './App.css';
import { useQuery } from '@tanstack/react-query';
import { getTodoList, Todo } from './api/todoService';
import TaskItem from './component/TaskItem';
import TaskForm from './component/TaskForm';
import { notification } from 'antd';

function App() {
  const [currentId, setCurrentId] = React.useState<string>('');
  const { data, refetch, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: () => getTodoList(),
  });
  const [notify, contextHolder] = notification.useNotification({
    stack: { threshold: 3 }, // Enables stacking
    maxCount: 5,
  });
  return (
    <div className='p-5 app'>
      {contextHolder}
      <TaskForm refetchTodo={refetch} notify={notify} currentId={currentId} 
            setCurrentId={setCurrentId} />
      <div className='grid grid-cols-4 gap-4'>
        {data?.map((item: Todo) => (
          <div>
            <TaskItem item={item} refetchTodo={refetch} notify={notify} currentId={currentId} 
            setCurrentId={setCurrentId} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
