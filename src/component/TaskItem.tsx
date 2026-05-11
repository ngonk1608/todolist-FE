import React from 'react'
import { deleteTodo, Todo } from '../api/todoService'
import { notification } from 'antd';
import { useMutation } from '@tanstack/react-query';
import { DeleteOutlined } from '@ant-design/icons';

interface TaskItemProps {
  item: Todo;
  refetchTodo: () => void;
  notify: any;
  currentId: string;
  setCurrentId: (id: string) => void;
}

const TaskItem = ({ item, refetchTodo, notify, currentId, setCurrentId }: TaskItemProps) => {

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => {
      setCurrentId('');
      notify.success({
        message: 'Todo deleted successfully',
      });

      refetchTodo();
    },
    onError: (error: any) => {
      notify.error({
        message: 'Error deleting todo',
      });
      console.error('Error deleting todo:', error);
    }
  });
  const handleDelete = () => {
    // if (currentId === item._id) {
    //   setCurrentId('');
    // }
    deleteMutation.mutate(item._id);
  }
  return (
    <div className='border border-blue-500 rounded-lg px-5 py-3 cursor-pointer'
      onClick={() => setCurrentId(item._id)}
      style={{
        backgroundColor: currentId === item._id ? '#E0E0E0' : 'white',
      }}
    >
      <p>task {item.task}</p>
      <div className='flex flex-row gap-3 pb-1 overflow-x-scroll'>
        {item?.tags?.map((tag: string) => (
          <div className='bg-orange-400 rounded-md px-2 py-1 mr-2'>
            {tag}
          </div>
        ))}
      </div>
      <div className='flex justify-between'>
        <p>status: <span>{item.status}</span></p>
        <DeleteOutlined onClick={handleDelete} className='text-red-500' />
      </div>
    </div>
  )
}

export default TaskItem
